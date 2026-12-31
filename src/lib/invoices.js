import {
	LicensePurchaseEmail,
	LicenseRenewalEmail,
} from "@/lib/email-templates";
import { generateInvoicePDF } from "@/lib/invoice-pdf";
import { prisma } from "@/lib/prisma";
import { FROM_EMAIL, getRecipientEmail, resend } from "@/lib/resend";

/**
 * Crée la facture d'un paiement, une seule fois par paiement (stripeRef).
 * Le numéro et la facture sont créés dans la même transaction : un échec ne
 * laisse pas de trou dans la numérotation.
 */
export async function createInvoice(data) {
	const find = () =>
		prisma.invoice.findUnique({ where: { stripeRef: data.stripeRef } });
	const existing = await find();
	if (existing) return existing;

	const issuedAt = new Date();
	const year = Number(
		issuedAt.toLocaleDateString("en", {
			year: "numeric",
			timeZone: "Europe/Paris",
		}),
	);
	try {
		return await prisma.$transaction(async (tx) => {
			const [{ last }] = await tx.$queryRaw`
				INSERT INTO "InvoiceCounter" ("year", "last") VALUES (${year}, 1)
				ON CONFLICT ("year") DO UPDATE SET "last" = "InvoiceCounter"."last" + 1
				RETURNING "last"`;
			return tx.invoice.create({
				data: {
					...data,
					issuedAt,
					number: `GMOS-${year}-${String(last).padStart(4, "0")}`,
				},
			});
		});
	} catch (error) {
		// Même paiement traité en parallèle (page de confirmation et webhook)
		if (error?.code === "P2002") {
			const created = await find();
			if (created) return created;
		}
		throw error;
	}
}

/**
 * Envoie la facture (et la clé pour un achat), une seule fois. En cas d'échec,
 * l'envoi est remis à faire et l'erreur remonte : le webhook sera rappelé par Stripe.
 */
export async function sendInvoice(invoice, licenseKey) {
	const { count } = await prisma.invoice.updateMany({
		where: { id: invoice.id, emailSentAt: null },
		data: { emailSentAt: new Date() },
	});
	if (count === 0) return;

	try {
		const pdf = await generateInvoicePDF({ ...invoice, licenseKey });
		const planName = invoice.plan === "PRO" ? "Pro" : "Entreprise";
		const { error } = await resend.emails.send({
			from: FROM_EMAIL,
			to: getRecipientEmail(invoice.email),
			subject: invoice.isRenewal
				? `Abonnement GameMaster OS ${planName} renouvelé - Facture ${invoice.number}`
				: `Votre licence GameMaster OS ${planName} - Facture ${invoice.number}`,
			react: invoice.isRenewal
				? LicenseRenewalEmail({
						customerName: invoice.customerName || "Client",
						amount: invoice.amount,
						invoiceNumber: invoice.number,
						paidUntil: invoice.periodEnd,
					})
				: LicensePurchaseEmail({
						customerName: invoice.customerName || "Client",
						email: invoice.email,
						licenseKey,
						plan: invoice.plan,
						price: invoice.amount,
						originalPrice: invoice.originalAmount,
						discount: invoice.originalAmount - invoice.amount,
						promoCode: invoice.promoCode,
						invoiceNumber: invoice.number,
						purchaseDate: invoice.issuedAt,
						paidUntil: invoice.periodEnd,
					}),
			attachments: [
				{ filename: `Facture-${invoice.number}.pdf`, content: pdf },
			],
		});
		// Resend renvoie ses erreurs au lieu de les lever
		if (error) throw new Error(`Resend: ${error.message}`);
	} catch (error) {
		await prisma.invoice.update({
			where: { id: invoice.id },
			data: { emailSentAt: null },
		});
		throw error;
	}
}
