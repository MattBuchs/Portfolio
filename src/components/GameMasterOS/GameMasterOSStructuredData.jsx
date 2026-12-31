"use client";

import { useMemo } from "react";
import { priceOf } from "@/lib/gamemasterPlans";
import { faq } from "./content";

const DESCRIPTION =
	"GameMaster OS est le logiciel Windows des game masters d'escape game : chrono, indices et indices programmés, sons, écran joueurs immersif, classement, plusieurs salles en même temps et pilotage depuis un téléphone.";
const SCREENSHOTS = [
	"https://matt-buchs.me/img/screenshots/v2/cockpit.webp",
	"https://matt-buchs.me/img/screenshots/v2/player.webp",
	"https://matt-buchs.me/img/screenshots/v2/ranking.webp",
	"https://matt-buchs.me/img/screenshots/v2/multiroom.webp",
	"https://matt-buchs.me/img/screenshots/v2/phone.webp",
];

export default function GameMasterOSStructuredData({ pricing, latestVersion }) {
	const structuredData = useMemo(() => {
		const paidOffers = [
			["PRO", "Licence PRO", "Salles illimitées, plusieurs salles en même temps, pilotage depuis un téléphone, tous les thèmes"],
			["BUSINESS", "Licence Entreprise", "Toutes les fonctions PRO, installation sur 3 postes, support prioritaire"],
		].flatMap(([plan, name, description]) =>
			["yearly", "once"].map((billing) => ({
				"@type": "Offer",
				name: `${name} (${billing === "yearly" ? "abonnement annuel" : "achat définitif"})`,
				price: priceOf(pricing, plan, billing).price.toString(),
				priceCurrency: "EUR",
				description,
				availability: "https://schema.org/InStock",
			})),
		);

		// SoftwareApplication Schema
		const softwareSchema = {
			"@context": "https://schema.org",
			"@type": "SoftwareApplication",
			"@id": "https://matt-buchs.me/gamemaster-os/#software",
			name: "GameMaster OS",
			applicationCategory: "BusinessApplication",
			operatingSystem: "Windows",
			description: DESCRIPTION,
			url: "https://matt-buchs.me/gamemaster-os",
			image: SCREENSHOTS[0],
			screenshot: SCREENSHOTS,
			author: {
				"@type": "Person",
				name: "Matt Buchs",
				url: "https://matt-buchs.me",
			},
			featureList: [
				"Chronomètre avec réglage du temps",
				"Écran joueurs immersif sur second écran",
				"Compteur d'indices et indices programmés",
				"Victoire / Défaite et classement des équipes",
				"Journal de partie exportable",
				"Reprise après coupure",
				"Plusieurs salles en même temps (PRO)",
				"Pilotage depuis un téléphone (PRO)",
				"Fonctionne hors ligne",
				"Français et anglais",
			],
			softwareVersion: latestVersion?.version || "2.1.1",
			offers: [
				{
					"@type": "Offer",
					name: "Version Gratuite",
					price: "0",
					priceCurrency: "EUR",
					description:
						"1 salle, écran joueurs, indices, classement et journal de partie",
					availability: "https://schema.org/InStock",
				},
				...paidOffers,
			],
		};

		// Product Schema for rich snippets in search results
		const productSchema = {
			"@context": "https://schema.org",
			"@type": "Product",
			name: "GameMaster OS - Licence PRO",
			description: DESCRIPTION,
			image: SCREENSHOTS[0],
			brand: {
				"@type": "Brand",
				name: "Matt Buchs",
			},
			offers: {
				"@type": "Offer",
				url: "https://matt-buchs.me/gamemaster-os",
				priceCurrency: "EUR",
				price: priceOf(pricing, "PRO", "once").price.toString(),
				availability: "https://schema.org/InStock",
				seller: {
					"@type": "Person",
					name: "Matt Buchs",
				},
			},
		};

		// FAQ Schema for SEO
		const faqSchema = {
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: faq.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a },
			})),
		};

		// Breadcrumb Schema
		const breadcrumbSchema = {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: "https://matt-buchs.me",
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "GameMaster OS",
					item: "https://matt-buchs.me/gamemaster-os",
				},
			],
		};

		return { softwareSchema, productSchema, faqSchema, breadcrumbSchema };
	}, [pricing, latestVersion]);

	if (!structuredData) return null;

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData.softwareSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData.productSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData.faqSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData.breadcrumbSchema),
				}}
			/>
		</>
	);
}
