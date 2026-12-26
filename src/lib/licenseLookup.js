import { prisma } from "@/lib/prisma";
import { decryptLicenseKey } from "@/lib/crypto";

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
