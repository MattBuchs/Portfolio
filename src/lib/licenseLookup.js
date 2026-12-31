import { prisma } from "@/lib/prisma";
import { decryptLicenseKey } from "@/lib/crypto";
import { signLicenseToken } from "@/lib/licenseToken";

/** Délai laissé après l'échéance pour un paiement en retard ou un PC hors ligne. */
export const GRACE_DAYS = 30;

const graceDaysOf = (license) => (license.cancelAtPeriodEnd ? 0 : GRACE_DAYS);

/** Abonnement terminé, délai de grâce compris ? Toujours faux pour un achat définitif. */
export function isLicenseExpired(license, now = Date.now()) {
	if (!license.paidUntil) return false;
	return now >= license.paidUntil.getTime() + graceDaysOf(license) * 24 * 60 * 60 * 1000;
}

/** Jeton signé d'une licence pour un ordinateur, avec la date de fin d'un abonnement. */
export function signTokenFor(license, { licenseKey, email, machineId }) {
	return signLicenseToken({
		licenseKey,
		email,
		plan: license.plan,
		machineId,
		expiresAt: license.paidUntil,
		graceDays: graceDaysOf(license),
	});
}

/**
 * Enregistre un ordinateur sur une licence. Un ordinateur déjà enregistré
 * (réinstallation, licence effacée…) ne consomme pas d'installation de plus.
 * @returns {Promise<object|null>} licence à jour, ou null si toutes les installations sont prises
 */
export async function registerMachine(license, machineId) {
	if (license.machineIds.includes(machineId)) return license;
	// Décrément atomique : deux activations simultanées ne peuvent pas
	// dépasser le nombre d'installations prévu
	const { count } = await prisma.license.updateMany({
		where: { id: license.id, remainingUsages: { gt: 0 } },
		data: {
			remainingUsages: { decrement: 1 },
			machineIds: { push: machineId },
		},
	});
	if (count === 0) return null;
	return prisma.license.findUnique({ where: { id: license.id } });
}

/** Email tel que saisi par le client : espaces retirés, casse ignorée à la recherche. */
export function normalizeEmail(email) {
	return typeof email === "string" ? email.trim() : "";
}

/** Clé de licence saisie : espaces retirés, en majuscules (format XXXX-XXXX-XXXX-XXXX). */
export function normalizeLicenseKey(key) {
	return typeof key === "string" ? key.trim().toUpperCase() : "";
}

/**
 * Licence active correspondant à un email et une clé (la clé est chiffrée en base).
 * L'email est comparé sans tenir compte des majuscules.
 * @returns {Promise<{ license: object|null, reason?: "email"|"key" }>}
 */
export async function findActiveLicense(email, licenseKey) {
	const licenses = await prisma.license.findMany({
		where: {
			isActive: true,
			email: { equals: normalizeEmail(email), mode: "insensitive" },
		},
	});

	if (!licenses.length) return { license: null, reason: "email" };

	const wanted = normalizeLicenseKey(licenseKey);
	for (const license of licenses) {
		try {
			if (decryptLicenseKey(license.licenseKey) === wanted) return { license };
		} catch {
			// Clé illisible (ancienne clé de chiffrement) : licence suivante
		}
	}
	return { license: null, reason: "key" };
}
