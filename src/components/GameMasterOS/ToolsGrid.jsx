"use client";

import {
	Archive,
	Languages,
	RefreshCw,
	RotateCcw,
	ScrollText,
	SlidersHorizontal,
	WifiOff,
	ZoomIn,
} from "lucide-react";
import { Reveal, SectionHeader } from "./ui";

const tools = [
	{
		icon: RotateCcw,
		title: "Reprise après coupure",
		text: "PC redémarré en pleine partie ? Au relancement, la partie reprend avec son chrono, ses indices et son journal.",
	},
	{
		icon: ScrollText,
		title: "Journal de partie",
		text: "Lancement, pauses, indices, ajustements : chaque action est horodatée et exportable pour le débrief.",
	},
	{
		icon: Archive,
		title: "Sauvegarde en un fichier",
		text: "Exportez salles, phrases, classement et réglages, avec ou sans vos fichiers audio, pour changer de PC.",
	},
	{
		icon: ZoomIn,
		title: "Taille d'affichage",
		text: "De 80 à 160 % pour les Game Masters qui lisent mieux en grand. Ctrl + et Ctrl − fonctionnent aussi.",
	},
	{
		icon: SlidersHorizontal,
		title: "Pilotage personnalisable",
		text: "Cachez ce que vous n'utilisez pas : sons, journal, indices programmés… L'écran reste épuré.",
	},
	{
		icon: RefreshCw,
		title: "Mises à jour automatiques",
		text: "Téléchargées en arrière-plan et proposées après la partie, jamais pendant.",
	},
	{
		icon: WifiOff,
		title: "100 % hors ligne",
		text: "Aucune connexion nécessaire pour jouer. Vos données restent sur votre PC.",
	},
	{
		icon: Languages,
		title: "Français et anglais",
		text: "Toute l'interface, l'écran joueurs compris, passe d'une langue à l'autre en un clic.",
	},
];

export default function ToolsGrid() {
	return (
		<section className="relative border-y border-white/5 bg-[#0e0e11] px-6 py-28">
			<div className="mx-auto max-w-6xl">
				<SectionHeader
					eyebrow="Au quotidien"
					title="Fiable, partie après partie"
					intro="Les petits détails qui évitent les mauvaises surprises un samedi soir à 21 h."
				/>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{tools.map((tool, index) => (
						<Reveal key={tool.title} delay={(index % 4) * 0.05}>
							<div className="gmos-card h-full p-6 transition-colors duration-300 hover:border-blue-500/30">
								<tool.icon
									className="mb-4 h-6 w-6 text-blue-400"
									aria-hidden="true"
								/>
								<h3 className="font-gmos text-lg font-semibold text-white">
									{tool.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-zinc-400">
									{tool.text}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
