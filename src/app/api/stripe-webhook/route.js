import {
	fulfillCheckout,
	handleInvoicePaid,
	handlePaymentFailed,
	handleRefund,
	handleSubscriptionChange,
	handleUpcomingRenewal,
} from "@/lib/fulfillment";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

// Seuls les identifiants de l'événement sont utilisés : l'état actuel est relu chez
// Stripe, donc l'ordre d'arrivée et la version d'API du webhook n'importent pas.
const handlers = {
	"checkout.session.completed": fulfillCheckout,
	"invoice.paid": handleInvoicePaid,
	"invoice.payment_failed": handlePaymentFailed,
	"invoice.upcoming": handleUpcomingRenewal,
	"customer.subscription.updated": handleSubscriptionChange,
	"customer.subscription.deleted": handleSubscriptionChange,
	"charge.refunded": handleRefund,
};

export async function POST(request) {
	const secret = process.env.STRIPE_WEBHOOK_SECRET;
	if (!secret) {
		console.error("STRIPE_WEBHOOK_SECRET n'est pas définie");
		return NextResponse.json({ error: "Webhook non configuré" }, { status: 500 });
	}

	let event;
	try {
		event = stripe.webhooks.constructEvent(
			await request.text(),
			request.headers.get("stripe-signature") || "",
			secret,
		);
	} catch {
		return NextResponse.json({ error: "Signature invalide" }, { status: 400 });
	}

	try {
		await handlers[event.type]?.(event.data.object.id, event.data.object);
		return NextResponse.json({ received: true });
	} catch (error) {
		// Réponse 500 : Stripe renverra l'événement plus tard
		console.error(`Webhook Stripe ${event.type}:`, error);
		return NextResponse.json({ error: "Échec du traitement" }, { status: 500 });
	}
}
