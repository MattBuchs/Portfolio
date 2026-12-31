import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/** Identifiant d'un objet Stripe, développé ou non. */
export const idOf = (value) =>
	typeof value === "string" ? value : (value?.id ?? null);
