"use client";

import Footer from "@/components/Footer";
import {
	businessFeatures,
	proFeatures,
} from "@/components/GameMasterOS/content";
import { Eyebrow, ProBadge } from "@/components/GameMasterOS/ui";
import NavBar from "@/components/Header/NavBar";
import { billingFromParam, planFromParam, priceOf } from "@/lib/gamemasterPlans";
import { motion, useReducedMotion } from "framer-motion";
import {
	ArrowLeft,
	Building2,
	Check,
	Crown,
	Lock,
	Mail,
	ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const plans = {
	pro: {
		name: "Version PRO",
		icon: Crown,
		tagline: "Pour un poste Game Master",
		lead: "Tout le gratuit, plus :",
		features: proFeatures,
	},
	enterprise: {
		name: "Version Entreprise",
		icon: Building2,
		tagline: "Pour 3 postes Game Master",
		lead: "Tout le PRO, plus :",
		features: businessFeatures,
	},
};

const inputClass =
	"w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-zinc-500 transition-colors focus:border-blue-500/70 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-60";

function Field({ id, label, required, hint, children }) {
	return (
		<div>
			<label
				htmlFor={id}
				className="mb-2 block text-sm font-semibold text-zinc-200"
			>
				{label}
				{required ? (
					<span className="ml-1 text-red-400" aria-hidden="true">
						*
					</span>
				) : (
					<span className="ml-1.5 font-normal text-zinc-500">(optionnel)</span>
				)}
			</label>
			{children}
			{hint && <p className="mt-1.5 text-xs text-zinc-500">{hint}</p>}
		</div>
	);
}

function CheckoutForm() {
	const searchParams = useSearchParams();
	const plan = searchParams.get("plan") === "enterprise" ? "enterprise" : "pro";
	const billing = billingFromParam(searchParams.get("billing"));
	const yearly = billing === "yearly";
	const reduce = useReducedMotion();

	const [formData, setFormData] = useState({
		email: "",
		name: "",
		company: "",
		promoCode: "",
	});
	const [acceptedTerms, setAcceptedTerms] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [promoValidation, setPromoValidation] = useState({
		isValidating: false,
		isValid: false,
		message: "",
		discountType: null,
		discountValue: 0,
	});
	const [pricing, setPricing] = useState(null);

	useEffect(() => {
		fetch("/api/pricing")
			.then((res) => res.json())
			.then(setPricing)
			.catch((err) => console.error("Error fetching pricing:", err));
	}, []);

	const { price, basePrice, onSale } = priceOf(
		pricing,
		planFromParam(plan),
		billing,
	);
	const selectedPlan = plans[plan];
	const PlanIcon = selectedPlan.icon;

	const validatePromoCode = async (code) => {
		if (!code) {
			setPromoValidation({
				isValidating: false,
				isValid: false,
				message: "",
				discountType: null,
				discountValue: 0,
			});
			return;
		}

		setPromoValidation((prev) => ({ ...prev, isValidating: true }));

		try {
			const response = await fetch("/api/validate-promo", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ promoCode: code, plan }),
			});
			const data = await response.json();
			setPromoValidation({
				isValidating: false,
				isValid: data.valid,
				message: data.message || "",
				discountType: data.discountType || null,
				discountValue: data.discountValue || 0,
			});
		} catch {
			setPromoValidation({
				isValidating: false,
				isValid: false,
				message: "Erreur lors de la validation",
				discountType: null,
				discountValue: 0,
			});
		}
	};

	const calculateFinalPrice = () => {
		if (!promoValidation.isValid) return price;
		if (promoValidation.discountType === "PERCENTAGE") {
			return price * (1 - promoValidation.discountValue / 100);
		}
		return Math.max(price - promoValidation.discountValue, 0);
	};

	const finalPrice = calculateFinalPrice();
	const euros = (n) => `${Number(n).toFixed(2).replace(".", ",")} €`;

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		if (!formData.email || !formData.name || !formData.company.trim()) {
			setError("Veuillez remplir tous les champs obligatoires");
			setLoading(false);
			return;
		}

		if (!acceptedTerms) {
			setError("Veuillez accepter les conditions générales de vente et le contrat de licence");
			setLoading(false);
			return;
		}

		try {
			const response = await fetch("/api/create-checkout-session", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					plan,
					billing,
					email: formData.email,
					name: formData.name,
					company: formData.company,
					promoCode: promoValidation.isValid ? formData.promoCode : null,
					acceptedTerms,
				}),
			});
			const data = await response.json();

			if (data.url) {
				window.location.assign(data.url);
			} else {
				setError(data.error || "Une erreur est survenue. Veuillez réessayer.");
				setLoading(false);
			}
		} catch {
			setError("Une erreur est survenue. Veuillez réessayer.");
			setLoading(false);
		}
	};

	const appear = (delay) =>
		reduce
			? {}
			: {
					initial: { opacity: 0, y: 16 },
					animate: { opacity: 1, y: 0 },
					transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
				};

	return (
		<>
			<NavBar />
			<main className="gmos-page relative min-h-screen overflow-x-clip px-6 pt-32 pb-24 md:pt-40">
				<div
					className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.14),transparent_60%)]"
					aria-hidden="true"
				/>
				<div
					className="gmos-grid-bg pointer-events-none absolute inset-0"
					aria-hidden="true"
				/>

				<div className="relative mx-auto max-w-6xl">
					<Link
						href="/gamemaster-os#pricing"
						className="gmos-focus inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
					>
						<ArrowLeft className="h-4 w-4" aria-hidden="true" />
						Retour aux offres
					</Link>

					<motion.div {...appear(0)} className="mt-8 mb-10">
						<Eyebrow className="mb-3">Paiement sécurisé</Eyebrow>
						<h1 className="font-gmos text-4xl font-bold text-white md:text-5xl">
							{yearly ? "Finaliser l'abonnement" : "Finaliser l'achat"}
						</h1>
					</motion.div>

					<div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
						{/* Formulaire */}
						<motion.div {...appear(0.05)} className="order-2 lg:order-1">
							<div className="gmos-card p-7 md:p-9">
								<p className="mb-8 text-zinc-400">
									Remplissez vos informations, puis réglez sur la page sécurisée
									de Stripe. Votre clé de licence arrive aussitôt.
								</p>

								{error && (
									<div
										role="alert"
										className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
									>
										{error}
									</div>
								)}

								<form onSubmit={handleSubmit} className="space-y-6">
									<Field
										id="email"
										label="Email"
										required
										hint="Votre clé de licence sera envoyée à cette adresse."
									>
										<input
											type="email"
											id="email"
											required
											autoComplete="email"
											value={formData.email}
											onChange={(e) =>
												setFormData({ ...formData, email: e.target.value })
											}
											className={inputClass}
											placeholder="votre@email.com"
										/>
									</Field>

									<Field id="name" label="Nom complet" required>
										<input
											type="text"
											id="name"
											required
											autoComplete="name"
											value={formData.name}
											onChange={(e) =>
												setFormData({ ...formData, name: e.target.value })
											}
											className={inputClass}
											placeholder="Prénom et nom"
										/>
									</Field>

									<div className="grid gap-6 sm:grid-cols-2">
										<Field
											id="company"
											label="Société ou établissement"
											required
											hint="Indépendant ? Indiquez votre nom commercial ou votre nom."
										>
											<input
												type="text"
												id="company"
												required
												autoComplete="organization"
												value={formData.company}
												onChange={(e) =>
													setFormData({ ...formData, company: e.target.value })
												}
												className={inputClass}
												placeholder="Nom de votre société"
											/>
										</Field>

										<Field id="promoCode" label="Code promo">
											<input
												type="text"
												id="promoCode"
												value={formData.promoCode}
												onChange={(e) =>
													setFormData({
														...formData,
														promoCode: e.target.value.toUpperCase(),
													})
												}
												onBlur={() =>
													formData.promoCode &&
													validatePromoCode(formData.promoCode)
												}
												className={`${inputClass} uppercase placeholder:normal-case`}
												placeholder="Code promo"
												disabled={promoValidation.isValidating}
											/>
											{promoValidation.isValidating && (
												<p className="mt-1.5 text-sm text-zinc-400">
													Validation en cours…
												</p>
											)}
											{promoValidation.message && (
												<p
													className={`mt-1.5 text-sm ${
														promoValidation.isValid
															? "text-emerald-400"
															: "text-red-400"
													}`}
												>
													{promoValidation.message}
												</p>
											)}
										</Field>
									</div>

									<label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-zinc-300">
										<input
											type="checkbox"
											required
											checked={acceptedTerms}
											onChange={(e) => setAcceptedTerms(e.target.checked)}
											className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
										/>
										<span>
											J&apos;achète pour les besoins de mon activité
											professionnelle ou associative, et j&apos;accepte les{" "}
											<Link
												href="/gamemaster-os/cgv"
												target="_blank"
												className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
											>
												conditions générales de vente
											</Link>{" "}
											et le{" "}
											<Link
												href="/gamemaster-os/licence"
												target="_blank"
												className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
											>
												contrat de licence
											</Link>
											.
										</span>
									</label>

									<button
										type="submit"
										disabled={loading}
										className="gmos-btn-primary w-full cursor-pointer py-4 text-lg disabled:cursor-not-allowed disabled:opacity-60"
									>
										{loading ? (
											<>
												<span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
												Redirection vers Stripe…
											</>
										) : (
											<>
												<Lock className="h-5 w-5" aria-hidden="true" />
												{yearly ? "S'abonner et payer" : "Payer"}{" "}
												{euros(finalPrice)} TTC
											</>
										)}
									</button>

									<p className="flex items-center justify-center gap-2 text-center text-xs text-zinc-500">
										<ShieldCheck
											className="h-4 w-4 shrink-0"
											aria-hidden="true"
										/>
										Paiement sécurisé par Stripe. Vos informations bancaires ne
										sont jamais stockées sur nos serveurs.
									</p>
								</form>
							</div>
						</motion.div>

						{/* Récapitulatif */}
						<motion.aside {...appear(0.1)} className="order-1 lg:order-2">
							<div className="relative overflow-hidden rounded-2xl border-2 border-blue-500/60 bg-linear-to-b from-blue-600/12 to-[#121215] p-7 shadow-[0_30px_70px_-35px_rgba(37,99,235,0.6)] md:p-8 lg:sticky lg:top-8">
								<div className="mb-5 flex items-start justify-between gap-3">
									<div className="flex items-center gap-3">
										<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
											<PlanIcon className="h-5 w-5" aria-hidden="true" />
										</span>
										<div>
											<h2 className="font-gmos text-2xl font-bold text-white">
												{selectedPlan.name}
											</h2>
											<p className="text-sm text-zinc-400">
												{selectedPlan.tagline}
											</p>
										</div>
									</div>
									{onSale ? (
										<span className="rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-zinc-950 uppercase">
											Promo
										</span>
									) : (
										<ProBadge />
									)}
								</div>

								<div className="space-y-2 border-b border-white/10 pb-6">
									{promoValidation.isValid && (
										<>
											<div className="flex items-baseline justify-between text-zinc-400">
												<span>Prix</span>
												<span className="line-through">
													{euros(price)}
												</span>
											</div>
											<div className="flex items-baseline justify-between font-semibold text-emerald-400">
												<span>Code {formData.promoCode}</span>
												<span>
													−
													{promoValidation.discountType === "PERCENTAGE"
														? `${promoValidation.discountValue} %`
														: euros(promoValidation.discountValue)}
												</span>
											</div>
										</>
									)}
									<div className="flex items-end justify-between pt-1">
										<span className="text-zinc-400">Total</span>
										<span>
											{onSale && !promoValidation.isValid && (
												<span className="mr-2 text-lg text-zinc-500 line-through">
													{euros(basePrice)}
												</span>
											)}
											<span className="font-gmos text-4xl font-bold text-white tabular-nums">
												{euros(finalPrice)}
											</span>
											<span className="ml-1.5 text-zinc-400">TTC</span>
										</span>
									</div>
									<p className="text-sm text-zinc-400">
										{yearly ? (
											<>
												Pour 1 an, puis {euros(price)} par an. Renouvelé
												automatiquement, résiliable en ligne à tout moment.
												{promoValidation.isValid &&
													" Le code promo s'applique à la première année."}
											</>
										) : (
											"Paiement unique, sans abonnement ni date de fin."
										)}
									</p>
								</div>

								<Link
									href={`/gamemaster-os/checkout?plan=${plan}&billing=${yearly ? "once" : "yearly"}`}
									replace
									scroll={false}
									className="mt-4 inline-block text-sm font-semibold text-blue-400 hover:text-blue-300"
								>
									{yearly
										? `Payer une seule fois : ${euros(priceOf(pricing, planFromParam(plan), "once").price)}`
										: `S'abonner à l'année : ${euros(priceOf(pricing, planFromParam(plan), "yearly").price)}`}
								</Link>

								<div className="py-6">
									<p className="mb-3 text-sm font-semibold text-zinc-300">
										{selectedPlan.lead}
									</p>
									<ul className="space-y-2.5">
										{selectedPlan.features.map((feature) => (
											<li
												key={feature}
												className="flex items-start gap-3 text-zinc-300"
											>
												<Check
													className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-400"
													aria-hidden="true"
												/>
												<span className="text-sm">{feature}</span>
											</li>
										))}
									</ul>
								</div>

								<div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/4 p-4 text-sm text-zinc-300">
									<Mail
										className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
										aria-hidden="true"
									/>
									<span>
										Après le paiement, votre clé de licence s&apos;affiche sur
										la page de confirmation et vous est envoyée par email, avec
										la facture.
									</span>
								</div>
							</div>
						</motion.aside>
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}

export default function CheckoutPage() {
	return (
		<Suspense
			fallback={
				<div className="flex min-h-screen items-center justify-center bg-[#09090b]">
					<div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
				</div>
			}
		>
			<CheckoutForm />
		</Suspense>
	);
}
