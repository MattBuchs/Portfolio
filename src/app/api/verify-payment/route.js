import { decryptLicenseKey } from "@/lib/crypto";
import { fulfillCheckout } from "@/lib/fulfillment";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// Nombre maximum d'affichages de la clé sur la page de confirmation
const MAX_VIEW_COUNT = 3;

export async function POST(request) {
	try {
		const { sessionId } = await request.json();

		if (!sessionId) {
			return NextResponse.json(
				{ error: "Session ID manquant" },
				{ status: 400 },
			);
		}

		const findLicense = () =>
			prisma.license.findUnique({ where: { sessionId } });
		let license = await findLicense();

		// Le webhook Stripe livre normalement la licence. S'il n'est pas encore
		// passé, elle est créée ici : le client n'attend pas.
		if (!license) {
			try {
				license = await fulfillCheckout(sessionId);
			} catch (error) {
				// Licence créée mais email en échec : le webhook le renverra
				license = await findLicense();
				if (!license) throw error;
				console.error("Livraison incomplète, reprise par le webhook:", error);
			}
		}

		if (!license) {
			return NextResponse.json(
				{ error: "Paiement non confirmé" },
				{ status: 400 },
			);
		}

		if (license.viewableUntil && new Date() > license.viewableUntil) {
			return NextResponse.json(
				{
					error: "Lien expiré",
					message:
						"Ce lien a expiré. Votre clé de licence vous a été envoyée par email lors de votre achat.",
					expired: true,
				},
				{ status: 403 },
			);
		}

		const { count } = await prisma.license.updateMany({
			where: { sessionId, viewCount: { lt: MAX_VIEW_COUNT } },
			data: { viewCount: { increment: 1 } },
		});
		if (count === 0) {
			return NextResponse.json(
				{
					error: "Limite de consultations atteinte",
					message:
						"Vous avez atteint le nombre maximum de consultations. Votre clé de licence vous a été envoyée par email lors de votre achat.",
					limitReached: true,
				},
				{ status: 403 },
			);
		}

		return NextResponse.json({
			success: true,
			licenseKey: decryptLicenseKey(license.licenseKey),
			email: license.email,
			paidUntil: license.paidUntil,
			viewsRemaining: Math.max(0, MAX_VIEW_COUNT - license.viewCount - 1),
		});
	} catch (error) {
		console.error("Verification error:", error);
		return NextResponse.json(
			{ error: "Erreur lors de la vérification" },
			{ status: 500 },
		);
	}
}
