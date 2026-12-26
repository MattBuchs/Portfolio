"use client";

import { Building2, Check, Clock, Crown, Download } from "lucide-react";
import Link from "next/link";
import { businessFeatures, proFeatures } from "./content";
import { Reveal, SectionHeader, useDownloadTracker } from "./ui";

const DEFAULT_PRICES = { PRO: 119, BUSINESS: 199 };

const plans = [
	{
		id: "FREE",
		name: "Gratuit",
		icon: Download,
		tagline: "Pour une salle, sans limite de durée",
		features: [
			"1 salle et 5 phrases",
			"Écran joueurs immersif",
			"Indices et indices programmés",
			"Victoire / Défaite et classement",
			"Journal de partie",
			"Reprise après coupure",
			"Mises à jour automatiques",
		],
	},
	{
		id: "PRO",
		name: "PRO",
		icon: Crown,
		tagline: "Pour un poste Game Master",
		featured: true,
		lead: "Tout le gratuit, plus :",
		features: proFeatures,
		cta: "Acheter la version PRO",
		href: "/gamemaster-os/checkout?plan=pro",
	},
	{
		id: "BUSINESS",
		name: "Entreprise",
		icon: Building2,
		tagline: "Pour 3 postes Game Master",
		lead: "Tout le PRO, plus :",
		features: businessFeatures,
		cta: "Acheter la version Entreprise",
		href: "/gamemaster-os/checkout?plan=enterprise",
	},
];

/** Prix affiché d'une offre, en tenant compte des promotions (même logique qu'avant). */
function priceInfo(pricing, id) {
	const plan = pricing?.find((p) => p.plan === id);
	if (!plan) return { price: DEFAULT_PRICES[id], onSale: false };
	const now = new Date();
	const expired = plan.saleEndDate && now > new Date(plan.saleEndDate);
	return {
		price: expired && plan.isOnSale ? plan.basePrice : plan.currentPrice,
		basePrice: plan.basePrice,
		onSale: plan.isOnSale && !expired && plan.currentPrice < plan.basePrice,
		saleEnd: plan.saleEndDate
			? new Date(plan.saleEndDate).toLocaleDateString("fr-FR", {
					day: "numeric",
					month: "long",
					year: "numeric",
				})
			: null,
	};
}

export default function PricingSection({
	pricing,
	loadingPricing,
	latestVersion,
}) {
	const trackDownload = useDownloadTracker(latestVersion);
	const anySale = ["PRO", "BUSINESS"].some(
		(id) => priceInfo(pricing, id).onSale,
	);

	return (
		<section
			id="pricing"
			className="relative scroll-mt-24 border-t border-white/5 bg-[#0e0e11] px-6 py-28"
		>
			<div className="mx-auto max-w-6xl">
				<SectionHeader
					eyebrow="Offres et tarifs"
					title="Commencez gratuitement"
					intro="Paiement unique, licence perpétuelle, pas d'abonnement."
				/>

				<div className="grid gap-6 md:grid-cols-3">
					{plans.map((plan, index) => {
						const info =
							plan.id === "FREE"
								? null
								: priceInfo(pricing, plan.id);
						return (
							<Reveal key={plan.id} delay={index * 0.08}>
								<div
									className={`relative flex h-full flex-col rounded-2xl p-8 ${
										plan.featured
											? "border-2 border-blue-500/70 bg-linear-to-b from-blue-600/15 to-[#121215] shadow-[0_30px_70px_-30px_rgba(37,99,235,0.6)]"
											: "gmos-card"
									}`}
								>
									{plan.featured && (
										<span className="absolute -top-3.5 left-1/2 -tranzinc-x-1/2 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold tracking-wider whitespace-nowrap text-white uppercase">
											Le plus populaire
										</span>
									)}

									<div className="mb-4 flex items-center gap-3">
										<span
											className={`flex h-11 w-11 items-center justify-center rounded-xl ${
												plan.featured
													? "bg-blue-600 text-white"
													: "bg-white/5 text-zinc-300"
											}`}
										>
											<plan.icon
												className="h-5 w-5"
												aria-hidden="true"
											/>
										</span>
										<h3 className="font-gmos text-2xl font-bold text-white">
											{plan.name}
										</h3>
									</div>
									<p className="text-zinc-400">
										{plan.tagline}
									</p>

									<div className="mt-6 mb-6">
										{/* Ligne réservée : les prix restent alignés quand une promotion barre l'ancien prix */}
										<div
											className={`mb-1 h-7 text-lg text-zinc-500 ${anySale ? "" : "hidden"}`}
										>
											{info?.onSale && info.basePrice && (
												<span className="line-through">
													{info.basePrice} €
												</span>
											)}
										</div>
										<span className="font-gmos text-5xl font-bold text-white">
											{plan.id === "FREE"
												? "0 €"
												: loadingPricing
													? "…"
													: `${info.price} €`}
										</span>
										<span className="ml-2 text-zinc-500">
											{plan.id === "FREE"
												? "à vie"
												: "TTC, une fois"}
										</span>
									</div>

									{info?.onSale && (
										<div className="mb-6 flex items-center gap-2 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-300">
											<Clock
												className="h-4 w-4 shrink-0"
												aria-hidden="true"
											/>
											Offre limitée
											{info.saleEnd &&
												` jusqu'au ${info.saleEnd}`}
										</div>
									)}

									{plan.lead && (
										<p className="mb-3 text-sm font-semibold text-zinc-300">
											{plan.lead}
										</p>
									)}
									<ul className="mb-8 flex-1 space-y-3">
										{plan.features.map((feature) => (
											<li
												key={feature}
												className="flex items-start gap-3 text-zinc-300"
											>
												<Check
													className={`mt-0.5 h-5 w-5 shrink-0 ${
														plan.featured
															? "text-blue-400"
															: "text-zinc-500"
													}`}
													aria-hidden="true"
												/>
												{feature}
											</li>
										))}
									</ul>

									{plan.id === "FREE" ? (
										<a
											href={
												latestVersion?.downloadUrl ||
												"/gamemaster-os/versions"
											}
											onClick={trackDownload}
											download={
												latestVersion?.downloadUrl
													? true
													: undefined
											}
											className="gmos-btn-ghost w-full"
										>
											<Download
												className="h-4 w-4"
												aria-hidden="true"
											/>
											Télécharger
										</a>
									) : (
										<a
											href={plan.href}
											className={`${plan.featured ? "gmos-btn-primary" : "gmos-btn-ghost"} w-full`}
										>
											{plan.cta}
										</a>
									)}
								</div>
							</Reveal>
						);
					})}
				</div>

				<p className="mt-10 text-center text-zinc-500">
					Besoin de plus de postes ?{" "}
					<Link
						href="/contact"
						className="font-medium text-blue-400 transition-colors hover:text-blue-300"
					>
						Contactez-moi pour une offre sur mesure →
					</Link>
				</p>
			</div>
		</section>
	);
}
