import {
	findActiveLicense,
	isLicenseExpired,
	normalizeLicenseKey,
	registerMachine,
	signTokenFor,
} from "@/lib/licenseLookup";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

const fail = (error, status) => NextResponse.json({ error }, { status });

/**
 * Espace licence, ouvert avec l'email de l'achat et la clé (pas de compte) :
 *  - status : offre, échéance et installations
 *  - portal : page Stripe pour la carte bancaire et la résiliation
 *  - file   : fichier de licence pour un ordinateur sans Internet
 */
export async function POST(request) {
	try {
		const { email, licenseKey, action, machineId } = await request.json();
		if (!email || !licenseKey) return fail("Email et clé requis", 400);

		const { license } = await findActiveLicense(email, licenseKey);
		if (!license) {
			return fail("Aucune licence ne correspond à cet email et à cette clé.", 404);
		}

		if (action === "status") {
			return NextResponse.json({
				plan: license.plan,
				paidUntil: license.paidUntil,
				cancelAtPeriodEnd: license.cancelAtPeriodEnd,
				expired: isLicenseExpired(license),
				usedInstallations: license.machineIds.length,
				maxUsages: license.maxUsages,
				hasSubscription: !!license.stripeSubscriptionId,
			});
		}

		if (action === "portal") {
			if (!license.stripeSubscriptionId || !license.stripeCustomerId) {
				return fail("Cette licence n'est pas un abonnement.", 400);
			}
			const session = await stripe.billingPortal.sessions.create({
				customer: license.stripeCustomerId,
				return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/gamemaster-os/abonnement`,
			});
			return NextResponse.json({ url: session.url });
		}

		if (action === "file") {
			if (isLicenseExpired(license)) return fail("Cet abonnement est terminé.", 402);

			let current = license;
			const code = String(machineId || "").trim().toLowerCase();
			if (code) {
				if (!/^[0-9a-f]{32}$/.test(code)) {
					return fail("Code de PC invalide : il contient 32 chiffres et lettres de a à f.", 400);
				}
				current = await registerMachine(license, code);
				if (!current) {
					return fail("Toutes les installations de cette licence sont déjà utilisées.", 403);
				}
			}
			if (!current.machineIds.length) return fail("Indiquez le code du PC à activer.", 400);

			const key = normalizeLicenseKey(licenseKey);
			const tokens = [...new Set(current.machineIds)].map((id) =>
				signTokenFor(current, {
					licenseKey: key,
					email: current.email,
					machineId: id,
				}),
			);
			if (tokens.includes(null)) return fail("Signature indisponible", 500);
			return NextResponse.json({
				format: "gamemaster-os-license",
				v: 1,
				key,
				email: current.email,
				plan: current.plan,
				tokens,
			});
		}

		return fail("Action invalide", 400);
	} catch (error) {
		console.error("License portal error:", error);
		return fail("Une erreur est survenue. Réessayez dans quelques minutes.", 500);
	}
}
