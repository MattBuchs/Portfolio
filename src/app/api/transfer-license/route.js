import { findActiveLicense } from "@/lib/licenseLookup";
import { LicenseTransferEmail } from "@/lib/email-templates";
import { prisma } from "@/lib/prisma";
import { FROM_EMAIL, getRecipientEmail, resend } from "@/lib/resend";
import { NextResponse } from "next/server";

// Headers CORS pour autoriser l'app Electron
const corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "PATCH, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
	return NextResponse.json({}, { headers: corsHeaders });
}

export async function PATCH(request) {
	try {
		const { licenseKey, email, machineId, timestamp } =
			await request.json();

		if (!email || !licenseKey || !machineId || !timestamp) {
			return NextResponse.json(
				{ error: "Paramètres manquants" },
				{ status: 400, headers: corsHeaders },
			);
		}

		// Vérifier la validité du timestamp
		const now = Date.now();
		const maxAge = 5 * 60 * 1000; // 5 minutes

		if (now - timestamp > maxAge) {
			return NextResponse.json(
				{ error: "Requête expirée" },
				{ status: 400, headers: corsHeaders },
			);
		}

		if (timestamp > now) {
			return NextResponse.json(
				{ error: "Timestamp invalide" },
				{ status: 400, headers: corsHeaders },
			);
		}

		const { license: matchingLicense, reason } = await findActiveLicense(email, licenseKey);
		if (!matchingLicense) {
			return NextResponse.json(
				{ error: reason === "email" ? "Aucune licence trouvée pour cet email" : "Clé de licence invalide pour cet email" },
				{ status: 404, headers: corsHeaders }
			);
		}

		// Vérification machine autorisée
		const isAuthorized = matchingLicense.machineIds.includes(machineId);

		if (!isAuthorized) {
			return NextResponse.json(
				{ error: "Machine non autorisée pour cette licence" },
				{ status: 403, headers: corsHeaders },
			);
		}

		if (matchingLicense.remainingUsages >= matchingLicense.maxUsages) {
			return NextResponse.json(
				{ error: "Le nombre maximum de transferts a été atteint" },
				{ status: 400, headers: corsHeaders },
			);
		}

		const updatedMachineIds = matchingLicense.machineIds.filter(
			(id) => id !== machineId,
		);

		// Ajoute 1 d'usage au compteur
		const updatedLicense = await prisma.license.update({
			where: {
				id: matchingLicense.id,
			},
			data: {
				// Ce PC a pu être enregistré plusieurs fois (ancien bug de réactivation) :
				// chaque inscription libérée rend une installation, sans dépasser le maximum
				remainingUsages: Math.min(
					matchingLicense.maxUsages,
					matchingLicense.remainingUsages +
						(matchingLicense.machineIds.length - updatedMachineIds.length),
				),
				machineIds: updatedMachineIds,
			},
		});

		// Envoyer un email de notification de transfert
		try {
			await resend.emails.send({
				from: FROM_EMAIL,
				to: getRecipientEmail(matchingLicense.email),
				subject: "GameMaster OS - Transfert de licence effectué",
				react: LicenseTransferEmail({
					customerName: matchingLicense.customerName,
					email: matchingLicense.email,
					licenseKey,
					plan: matchingLicense.plan,
					remainingUsages:
						matchingLicense.maxUsages -
						updatedLicense.remainingUsages,
					machineId,
				}),
			});
		} catch (emailError) {
			console.error(
				"Erreur lors de l'envoi de l'email de transfert:",
				emailError,
			);
		}

		return NextResponse.json(
			{ success: true, message: "Licence transférée avec succès" },
			{ status: 200, headers: corsHeaders },
		);
	} catch (error) {
		console.error("Erreur lors du transfert de licence :", error);
		return NextResponse.json(
			{ error: "Erreur interne du serveur" },
			{ status: 500, headers: corsHeaders },
		);
	}
}
