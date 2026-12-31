import {
	decryptLicenseKey,
	encryptLicenseKey,
	generateLicenseKey,
	generateLicenseSecret,
} from "@/lib/crypto";
import { sendDiscordNotification } from "@/lib/discord";
import {
	LicensePaymentFailedEmail,
	LicenseRenewalNoticeEmail,
} from "@/lib/email-templates";
import { PLAN_USAGES, planFromParam } from "@/lib/gamemasterPlans";
import { createInvoice, sendInvoice } from "@/lib/invoices";
import { prisma } from "@/lib/prisma";
import { FROM_EMAIL, getRecipientEmail, resend } from "@/lib/resend";
import { idOf, stripe } from "@/lib/stripe";

// Durée pendant laquelle la page de confirmation affiche la clé
const VIEW_EXPIRY_HOURS = 24;

const fromUnix = (seconds) => new Date(seconds * 1000);

function formatAddress(address) {
	if (!address) return null;
	const city = [address.postal_code, address.city].filter(Boolean).join(" ");
	return (
		[address.line1, address.line2, city, address.country]
			.filter(Boolean)
			.join("\n") || null
	);
}

/** Fin de la période payée, d'après les lignes de la facture Stripe. */
function invoicePeriod(invoice) {
	const periods = invoice.lines.data.map((line) => line.period);
	return {
		start: fromUnix(Math.min(...periods.map((p) => p.start))),
		end: fromUnix(Math.max(...periods.map((p) => p.end))),
	};
}

async function notifySale(details) {
	try {
		await sendDiscordNotification(details);
	} catch (error) {
		console.error("Erreur Discord webhook:", error);
	}
}

/**
 * Livre un paiement : licence, facture et email. Appelée par le webhook Stripe
 * et par la page de confirmation, dans n'importe quel ordre et autant de fois
 * que nécessaire : chaque étape n'est faite qu'une fois.
 *
 * @returns {Promise<object|null>} la licence, ou null si rien n'est à livrer
 */
export async function fulfillCheckout(sessionId) {
	const session = await stripe.checkout.sessions.retrieve(sessionId, {
		expand: ["invoice"],
	});
	// Paiement en attente, ou session étrangère à GameMaster OS
	if (session.payment_status !== "paid" || !session.metadata?.plan) return null;

	const { metadata } = session;
	const plan = planFromParam(metadata.plan);
	const amount = session.amount_total / 100;
	const originalAmount = parseFloat(metadata.originalPrice) || amount;
	const promoCode = metadata.promoCode || null;
	const email = session.customer_email || session.customer_details?.email;
	const period =
		session.mode === "subscription" ? invoicePeriod(session.invoice) : null;

	let license = await prisma.license.findUnique({ where: { sessionId } });
	if (!license) {
		const viewableUntil = new Date();
		viewableUntil.setHours(viewableUntil.getHours() + VIEW_EXPIRY_HOURS);
		try {
			license = await prisma.license.create({
				data: {
					sessionId,
					email,
					licenseKey: encryptLicenseKey(generateLicenseKey()),
					licenseSecret: generateLicenseSecret(),
					plan,
					maxUsages: PLAN_USAGES[plan],
					remainingUsages: PLAN_USAGES[plan],
					customerName: metadata.name || null,
					company: metadata.company || null,
					price: amount,
					originalPrice: originalAmount,
					promoCode,
					discount: originalAmount > amount ? originalAmount - amount : null,
					viewableUntil,
					paidUntil: period?.end ?? null,
					stripeCustomerId: idOf(session.customer),
					stripeSubscriptionId: idOf(session.subscription),
					stripePaymentIntentId: idOf(session.payment_intent),
				},
			});

			if (promoCode) {
				// Un code supprimé entre-temps ne doit pas bloquer la livraison
				await prisma.promoCode.updateMany({
					where: { code: promoCode },
					data: { usedCount: { increment: 1 } },
				});
			}
			await notifySale({
				plan,
				price: amount,
				originalPrice: originalAmount,
				discount: license.discount,
				promoCode,
			});
		} catch (error) {
			// Webhook et page de confirmation simultanés : l'autre a créé la licence
			if (error?.code !== "P2002") throw error;
			license = await prisma.license.findUnique({ where: { sessionId } });
			if (!license) throw error;
		}
	}

	const invoice = await createInvoice({
		stripeRef: sessionId,
		licenseId: license.id,
		plan,
		customerName: license.customerName,
		company: license.company,
		address: formatAddress(session.customer_details?.address),
		email: license.email,
		originalAmount,
		amount,
		promoCode,
		periodStart: period?.start ?? null,
		periodEnd: period?.end ?? null,
	});
	await sendInvoice(invoice, decryptLicenseKey(license.licenseKey));
	return license;
}

const subscriptionIdOf = (invoice) =>
	idOf(
		invoice.parent?.subscription_details?.subscription ??
			invoice.subscription, // webhook réglé sur une ancienne version d'API
	);

const findBySubscription = (id) =>
	id
		? prisma.license.findUnique({ where: { stripeSubscriptionId: id } })
		: null;

/** Renouvellement payé : prolonge l'abonnement et envoie la facture. */
export async function handleInvoicePaid(invoiceId) {
	const stripeInvoice = await stripe.invoices.retrieve(invoiceId);
	// Le premier paiement est livré par fulfillCheckout
	if (stripeInvoice.billing_reason === "subscription_create") return;
	if (stripeInvoice.status !== "paid") return;
	const license = await findBySubscription(subscriptionIdOf(stripeInvoice));
	if (!license?.isActive) return;

	const period = invoicePeriod(stripeInvoice);
	// Condition sur la date : un ancien événement ne raccourcit pas l'abonnement
	await prisma.license.updateMany({
		where: { id: license.id, paidUntil: { lt: period.end } },
		data: { paidUntil: period.end },
	});

	const amount = stripeInvoice.amount_paid / 100;
	const invoice = await createInvoice({
		stripeRef: invoiceId,
		licenseId: license.id,
		isRenewal: true,
		plan: license.plan,
		customerName: license.customerName,
		company: license.company,
		address: formatAddress(stripeInvoice.customer_address),
		email: license.email,
		originalAmount: amount,
		amount,
		periodStart: period.start,
		periodEnd: period.end,
	});
	const isNew = !invoice.emailSentAt;
	await sendInvoice(invoice, decryptLicenseKey(license.licenseKey));
	if (isNew) {
		await notifySale({
			title: "🔁 Abonnement GameMaster OS renouvelé",
			plan: license.plan,
			price: amount,
			originalPrice: amount,
		});
	}
}

async function sendEmail(license, subject, react) {
	const { error } = await resend.emails.send({
		from: FROM_EMAIL,
		to: getRecipientEmail(license.email),
		subject,
		react,
	});
	if (error) throw new Error(`Resend: ${error.message}`);
}

/** Paiement refusé : prévient le client au premier échec, Stripe réessaie ensuite. */
export async function handlePaymentFailed(invoiceId) {
	const invoice = await stripe.invoices.retrieve(invoiceId);
	if (invoice.billing_reason === "subscription_create") return; // refus affiché à l'achat
	if (invoice.status !== "open" || invoice.attempt_count > 1) return;
	const license = await findBySubscription(subscriptionIdOf(invoice));
	if (!license?.isActive) return;
	await sendEmail(
		license,
		"Le paiement de votre abonnement GameMaster OS a échoué",
		LicensePaymentFailedEmail({
			customerName: license.customerName || "Client",
			amount: invoice.amount_due / 100,
		}),
	);
}

/**
 * Annonce la reconduction et son prix avant le prélèvement (obligatoire pour les
 * associations : article L. 215-1 du Code de la consommation). Le délai se règle
 * dans Stripe. Une facture à venir n'a pas d'identifiant : seul l'abonnement est lu.
 */
export async function handleUpcomingRenewal(_id, upcoming) {
	const license = await findBySubscription(subscriptionIdOf(upcoming));
	if (!license?.isActive || !license.paidUntil || license.cancelAtPeriodEnd) return;
	const { paidUntil } = license;
	const { count } = await prisma.license.updateMany({
		where: {
			id: license.id,
			OR: [{ renewalNoticeFor: null }, { renewalNoticeFor: { not: paidUntil } }],
		},
		data: { renewalNoticeFor: paidUntil },
	});
	if (count === 0) return;
	try {
		await sendEmail(
			license,
			"Votre abonnement GameMaster OS sera bientôt renouvelé",
			LicenseRenewalNoticeEmail({
				customerName: license.customerName || "Client",
				amount: upcoming.amount_due / 100,
				renewsAt: paidUntil,
			}),
		);
	} catch (error) {
		await prisma.license.update({
			where: { id: license.id },
			data: { renewalNoticeFor: null },
		});
		throw error;
	}
}

/** Résiliation, annulation d'une résiliation ou fin de l'abonnement. */
export async function handleSubscriptionChange(subscriptionId) {
	const license = await findBySubscription(subscriptionId);
	if (!license) return;
	const sub = await stripe.subscriptions.retrieve(subscriptionId);
	const cancelAtPeriodEnd =
		sub.cancel_at_period_end || !!sub.cancel_at || sub.status === "canceled";
	await prisma.license.update({
		where: { id: license.id },
		data: { cancelAtPeriodEnd },
	});
}

/** Remboursement total : la licence est désactivée et l'abonnement arrêté. */
export async function handleRefund(chargeId) {
	const charge = await stripe.charges.retrieve(chargeId);
	if (!charge.refunded) return; // remboursement partiel : la licence reste valable

	const paymentIntentId = idOf(charge.payment_intent);
	const customerId = idOf(charge.customer);
	const license =
		(paymentIntentId &&
			(await prisma.license.findFirst({
				where: { stripePaymentIntentId: paymentIntentId },
			}))) ||
		(customerId &&
			(await prisma.license.findFirst({
				where: {
					stripeCustomerId: customerId,
					stripeSubscriptionId: { not: null },
				},
			})));
	if (!license) return;

	if (license.stripeSubscriptionId) {
		const sub = await stripe.subscriptions.retrieve(
			license.stripeSubscriptionId,
		);
		if (sub.status !== "canceled") await stripe.subscriptions.cancel(sub.id);
	}
	await prisma.license.update({
		where: { id: license.id },
		data: {
			isActive: false,
			...(license.stripeSubscriptionId ? { cancelAtPeriodEnd: true } : {}),
		},
	});
}
