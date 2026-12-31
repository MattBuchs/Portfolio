import {
    billingFromParam,
    planFromParam,
    priceOf,
} from "@/lib/gamemasterPlans";
import { TERMS_VERSION } from "@/lib/gamemasterLegal";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

const PLAN_NAMES = {
    PRO: "GameMaster OS PRO",
    BUSINESS: "GameMaster OS Entreprise",
};

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

/** Code promo applicable à l'offre, ou null. */
async function findPromo(code, plan) {
    if (!code) return null;
    const promo = await prisma.promoCode.findUnique({ where: { code } });
    if (!promo) return null;
    const now = new Date();
    const valid =
        promo.isActive &&
        now >= promo.validFrom &&
        (!promo.validUntil || now <= promo.validUntil) &&
        (!promo.maxUses || promo.usedCount < promo.maxUses) &&
        (promo.applicablePlans.length === 0 ||
            promo.applicablePlans.includes(plan));
    return valid ? promo : null;
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, name, company, promoCode, acceptedTerms } = body;
        const plan = planFromParam(body.plan);
        const billing = billingFromParam(body.billing);
        const yearly = billing === "yearly";

        if (!email || !name) return fail("Veuillez remplir tous les champs obligatoires.");
        // Vente réservée aux professionnels, après acceptation des CGV
        if (!String(company || "").trim()) {
            return fail("Indiquez le nom de votre société ou établissement.");
        }
        if (acceptedTerms !== true) {
            return fail(
                "Veuillez accepter les conditions générales de vente et le contrat de licence."
            );
        }

        const { price } = priceOf(await prisma.planPricing.findMany(), plan, billing);
        const baseAmount = Math.round(price * 100);

        const promo = await findPromo(promoCode, plan);
        const discount = !promo
            ? 0
            : promo.discountType === "PERCENTAGE"
              ? Math.round((baseAmount * promo.discountValue) / 100)
              : Math.round(promo.discountValue * 100);
        const finalAmount = Math.max(baseAmount - discount, 0);

        // Stripe refuse les paiements par carte sous 0,50 € (ex. code promo à 100 %) :
        // message clair plutôt qu'une erreur générique
        if (finalAmount < 50) {
            return fail(
                "Montant trop faible pour un paiement par carte (minimum 0,50 €). Contactez-nous pour obtenir votre licence."
            );
        }

        const planParam = plan === "BUSINESS" ? "enterprise" : "pro";
        const metadata = {
            plan: planParam,
            billing,
            name: name || "",
            company: company || "",
            promoCode: promo?.code || "",
            originalPrice: price.toString(),
            // Preuve de l'acceptation des CGV et du contrat de licence
            termsVersion: TERMS_VERSION,
            termsAcceptedAt: new Date().toISOString(),
        };

        // Abonnement : la réduction ne porte que sur la première année
        const coupon =
            yearly && discount > 0
                ? await stripe.coupons.create({
                      amount_off: baseAmount - finalAmount,
                      currency: "eur",
                      duration: "once",
                      max_redemptions: 1,
                      name: `Code ${promo.code}`.slice(0, 40),
                  })
                : null;

        const session = await stripe.checkout.sessions.create({
            mode: yearly ? "subscription" : "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "eur",
                        product_data: {
                            name: PLAN_NAMES[plan],
                            description: `${
                                yearly ? "Abonnement annuel" : "Licence définitive"
                            } ${PLAN_NAMES[plan]}${
                                promo ? ` (code promo : ${promo.code})` : ""
                            }`,
                        },
                        unit_amount: yearly ? baseAmount : finalAmount,
                        ...(yearly ? { recurring: { interval: "year" } } : {}),
                    },
                    quantity: 1,
                },
            ],
            ...(coupon ? { discounts: [{ coupon: coupon.id }] } : {}),
            ...(yearly ? { subscription_data: { metadata } } : {}),
            // Adresse du client : obligatoire sur une facture entre professionnels
            billing_address_collection: "required",
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/gamemaster-os/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/gamemaster-os/checkout?plan=${planParam}&billing=${billing}`,
            customer_email: email,
            metadata,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error("Stripe error:", error);
        return fail("Erreur lors de la création de la session", 500);
    }
}
