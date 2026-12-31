import crypto from "crypto";

/**
 * Jeton de licence GameMaster OS, signé par le serveur (Ed25519).
 *
 * L'application ne contient que la clé publique : elle peut vérifier un jeton
 * mais pas en fabriquer. Le jeton est lié à la clé, à l'email, à l'offre et à
 * l'ordinateur (machineId) : copier license.json sur un autre PC ne suffit pas.
 *
 * Abonnement : le jeton (v2) porte la date de fin payée (exp) et le délai de
 * grâce en jours (g). L'application les vérifie sans Internet.
 *
 * Format : base64url(JSON du contenu) + "." + base64url(signature)
 */

let privateKey = null;

function getPrivateKey() {
	if (privateKey) return privateKey;
	const raw = process.env.LICENSE_SIGNING_PRIVATE_KEY;
	if (!raw) return null;
	privateKey = crypto.createPrivateKey({
		key: Buffer.from(raw.trim(), "base64"),
		format: "der",
		type: "pkcs8",
	});
	return privateKey;
}

/**
 * @param {{ licenseKey: string, email: string, plan: string, machineId: string, expiresAt?: Date|null, graceDays?: number }} data
 * @returns {string|null} jeton signé, ou null si la clé de signature n'est pas configurée
 */
export function signLicenseToken({ licenseKey, email, plan, machineId, expiresAt, graceDays = 0 }) {
	const key = getPrivateKey();
	if (!key) {
		console.error("LICENSE_SIGNING_PRIVATE_KEY n'est pas définie : licence non signée");
		return null;
	}
	const payload = Buffer.from(
		JSON.stringify({
			v: expiresAt ? 2 : 1,
			k: licenseKey,
			e: email,
			p: String(plan || "PRO").toUpperCase(),
			m: machineId,
			iat: new Date().toISOString(),
			...(expiresAt ? { exp: expiresAt.toISOString(), g: graceDays } : {}),
		}),
	).toString("base64url");
	const signature = crypto.sign(null, Buffer.from(payload), key).toString("base64url");
	return `${payload}.${signature}`;
}
