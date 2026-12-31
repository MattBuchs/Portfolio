/** Offres GameMaster OS : règles partagées par le site et l'API. */

// Utilisés si la table PlanPricing est vide ou indisponible
export const DEFAULT_PRICING = [
	{
		plan: "PRO",
		basePrice: 249.99,
		currentPrice: 249.99,
		yearlyPrice: 79.99,
		isOnSale: false,
		saleEndDate: null,
	},
	{
		plan: "BUSINESS",
		basePrice: 379.99,
		currentPrice: 379.99,
		yearlyPrice: 159.99,
		isOnSale: false,
		saleEndDate: null,
	},
];

/** Nombre d'ordinateurs par offre. */
export const PLAN_USAGES = { PRO: 1, BUSINESS: 3 };

export const planFromParam = (param) =>
	param === "enterprise" ? "BUSINESS" : "PRO";
export const billingFromParam = (param) =>
	param === "once" ? "once" : "yearly";

/** Prix d'une offre. Les promotions ne concernent que l'achat définitif. */
export function priceOf(pricing, plan, billing, now = new Date()) {
	const fallback = DEFAULT_PRICING.find((p) => p.plan === plan);
	const row =
		(Array.isArray(pricing) && pricing.find((p) => p.plan === plan)) ||
		fallback;
	if (billing === "yearly") {
		return { price: row.yearlyPrice ?? fallback.yearlyPrice, onSale: false };
	}
	const expired = row.saleEndDate && now > new Date(row.saleEndDate);
	return {
		price: row.isOnSale && expired ? row.basePrice : row.currentPrice,
		basePrice: row.basePrice,
		onSale: row.isOnSale && !expired && row.currentPrice < row.basePrice,
		saleEndDate: row.saleEndDate,
	};
}

/** « 89 € » ou « 149,99 € » */
export function formatEuros(value) {
	const n = Number(value);
	return `${Number.isInteger(n) ? n : n.toFixed(2).replace(".", ",")} €`;
}
