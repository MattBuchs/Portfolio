"use client";

import { Cpu, Download, MonitorSmartphone, Play, WifiOff } from "lucide-react";
import { Reveal, SectionHeader } from "./ui";

const steps = [
	{
		icon: Download,
		title: "Téléchargez l'installeur",
		text: "Un seul fichier pour Windows. La version gratuite ne demande aucun compte.",
	},
	{
		icon: Play,
		title: "Créez votre salle",
		text: "Durée, sons, phrases et indices programmés : quelques minutes suffisent.",
	},
	{
		icon: MonitorSmartphone,
		title: "Branchez l'écran joueurs",
		text: "TV ou projecteur : l'écran joueurs s'ouvre en plein écran sur l'écran choisi.",
	},
];

const requirements = [
	{ icon: Cpu, text: "Windows 10 ou 11, 64 bits" },
	{
		icon: MonitorSmartphone,
		text: "Un second écran pour les joueurs (TV, projecteur)",
	},
	{ icon: WifiOff, text: "Pas d'Internet nécessaire pour jouer" },
];

export default function InstallationSection() {
	return (
		<section id="installation" className="relative scroll-mt-24 px-6 py-28">
			<div className="mx-auto max-w-6xl">
				<SectionHeader
					eyebrow="Installation"
					title="Prêt en trois étapes"
					intro="Les mises à jour s'installent ensuite toutes seules, sans toucher à vos salles."
				/>

				<ol className="grid gap-6 md:grid-cols-3">
					{steps.map((step, index) => (
						<Reveal key={step.title} delay={index * 0.08}>
							<li className="gmos-card relative h-full p-7">
								<span className="font-gmos absolute top-5 right-6 text-5xl font-bold text-white/5">
									{index + 1}
								</span>
								<span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
									<step.icon className="h-5 w-5" aria-hidden="true" />
								</span>
								<h3 className="font-gmos text-xl font-semibold text-white">
									{step.title}
								</h3>
								<p className="mt-2 leading-relaxed text-zinc-400">
									{step.text}
								</p>
							</li>
						</Reveal>
					))}
				</ol>

				<Reveal className="mt-6">
					<ul className="flex flex-col justify-center gap-3 rounded-2xl border border-white/10 px-6 py-5 text-sm text-zinc-400 md:flex-row md:gap-10">
						{requirements.map((req) => (
							<li key={req.text} className="flex items-center gap-2.5">
								<req.icon
									className="h-4 w-4 text-zinc-500"
									aria-hidden="true"
								/>
								{req.text}
							</li>
						))}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}
