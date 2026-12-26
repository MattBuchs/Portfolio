"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Lightbulb, Monitor, Timer, Trophy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { playerStates, shots } from "./content";
import { AppFrame, Eyebrow, ProBadge, Reveal, SectionHeader, Shot } from "./ui";

function FeatureRow({
	icon: Icon,
	eyebrow,
	title,
	text,
	points,
	media,
	reverse,
	glow = "rgba(37,99,235,0.32)",
}) {
	return (
		<div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
			<Reveal className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
				<div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
					<Icon className="h-5 w-5" aria-hidden="true" />
				</div>
				<Eyebrow className="mb-3">{eyebrow}</Eyebrow>
				<h3 className="font-gmos text-3xl font-bold text-white md:text-4xl">
					{title}
				</h3>
				<p className="mt-4 text-lg leading-relaxed text-zinc-400">{text}</p>
				<ul className="mt-6 space-y-3">
					{points.map((point) => (
						<li
							key={typeof point === "string" ? point : point.key}
							className="flex items-start gap-3 text-zinc-300"
						>
							<Check
								className="mt-1 h-4 w-4 shrink-0 text-blue-400"
								aria-hidden="true"
							/>
							<span>{typeof point === "string" ? point : point.node}</span>
						</li>
					))}
				</ul>
			</Reveal>
			<Reveal
				delay={0.1}
				className={`relative isolate lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}
			>
				{glow && <Glow color={glow} />}
				{media}
			</Reveal>
		</div>
	);
}

/** Lumière d'ambiance derrière une capture, comme la lueur de l'écran joueurs. */
function Glow({ color }) {
	return (
		<div
			className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-[45%] blur-[70px]"
			style={{ background: color }}
			aria-hidden="true"
		/>
	);
}

/* Couleur du halo de l'écran joueurs selon l'état affiché (mêmes couleurs que l'application). */
const playerGlow = {
	running: "rgba(37,99,235,0.34)",
	critical: "rgba(239,68,68,0.3)",
	paused: "rgba(148,163,184,0.16)",
	victory: "rgba(16,185,129,0.28)",
};

/** Écran joueurs : onglets pour voir ses différents états. */
function PlayerScreens({ onOpenShot }) {
	const [active, setActive] = useState(playerStates[0].id);
	const reduce = useReducedMotion();
	const current = playerStates.find((s) => s.id === active);

	return (
		<div className="relative">
			{/* Le halo prend la couleur de l'état affiché */}
			<AnimatePresence initial={false}>
				<motion.div
					key={current.id}
					initial={reduce ? false : { opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={reduce ? undefined : { opacity: 0 }}
					transition={{ duration: 0.6 }}
					className="pointer-events-none absolute inset-0 -z-10"
					aria-hidden="true"
				>
					<Glow color={playerGlow[current.id] || playerGlow.running} />
				</motion.div>
			</AnimatePresence>
			<div
				role="tablist"
				aria-label="États de l'écran joueurs"
				className="mb-4 flex flex-wrap gap-2"
			>
				{playerStates.map((state) => (
					<button
						key={state.id}
						type="button"
						role="tab"
						aria-selected={state.id === active}
						onClick={() => setActive(state.id)}
						className={`gmos-focus rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
							state.id === active
								? "border-blue-500/60 bg-blue-600/20 text-white"
								: "border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
						}`}
					>
						{state.tab}
					</button>
				))}
			</div>
			<div className="rounded-xl border border-white/10 bg-black p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
				<div className="relative aspect-video overflow-hidden rounded-lg">
					<AnimatePresence initial={false} mode="popLayout">
						<motion.button
							key={current.id}
							type="button"
							onClick={() => onOpenShot(current.shot)}
							initial={reduce ? false : { opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={reduce ? undefined : { opacity: 0 }}
							transition={{ duration: 0.35 }}
							className="gmos-focus absolute inset-0 cursor-zoom-in"
							aria-label={`Agrandir : ${current.shot.label}`}
						>
							<Image
								src={current.shot.src}
								alt={current.shot.alt}
								fill
								sizes="(max-width: 1024px) 100vw, 700px"
								className="object-cover"
							/>
						</motion.button>
					</AnimatePresence>
				</div>
			</div>
			<p className="mt-4 min-h-12 text-sm text-zinc-400">{current.text}</p>
		</div>
	);
}

export default function GameplaySection({ onOpenShot }) {
	return (
		<section id="features" className="relative overflow-hidden px-6 py-28">
			<div
				className="pointer-events-none absolute top-[18%] -left-[20%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_65%)]"
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute top-[55%] -right-[22%] h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_65%)]"
				aria-hidden="true"
			/>
			<div className="relative mx-auto max-w-6xl">
				<SectionHeader
					eyebrow="Pendant la partie"
					title="Tout ce qu'il faut, à portée de clic"
					intro="Les deux écrans d'une partie ont été pensés pour être lisibles d'un coup d'œil : le pilotage pour le Game Master, l'écran immersif pour les joueurs."
				/>

				<div className="space-y-28">
					<FeatureRow
						icon={Timer}
						eyebrow="Écran de pilotage"
						title="Le chrono et les messages au même endroit"
						text="Rangé par ordre d'importance : le chrono en grand, les commandes, puis les messages, les indices et les sons de la salle."
						points={[
							"Chrono géant avec barre de progression, orange sous 5 minutes, rouge pendant la dernière",
							"Ajoutez ou retirez du temps en un clic : −5, −1, +1, +5 min",
							"Bloc « À l'écran » : vous voyez en direct ce que lisent les joueurs",
							"Phrases prêtes à l'emploi, avec catégories, favoris et recherche",
							"Raccourcis clavier et taille d'affichage réglable de 80 à 160 %",
						]}
						media={
							<AppFrame>
								<Shot shot={shots.cockpit} onOpen={onOpenShot} />
							</AppFrame>
						}
					/>

					<FeatureRow
						reverse
						icon={Monitor}
						eyebrow="Écran joueurs"
						title="Une ambiance qui tient jusqu'à la dernière seconde"
						text="Sur la TV ou le projecteur de la salle, en plein écran automatiquement. Le chrono reste lisible de loin, sans fioritures qui distraient les joueurs."
						points={[
							"Message en bas de l'écran comme un sous-titre, avec un fondu",
							"Compteur d'indices visible par les joueurs (facultatif)",
							"Mode photo en pause et écran de fin Victoire / Défaite",
							{
								key: "logo",
								node: (
									<>
										Votre logo sur l&apos;écran joueurs{" "}
										<ProBadge className="ml-1 align-middle" />
									</>
								),
							},
						]}
						glow={null}
						media={<PlayerScreens onOpenShot={onOpenShot} />}
					/>

					<FeatureRow
						icon={Lightbulb}
						eyebrow="Indices"
						title="Des indices comptés, et même programmés"
						text="Fixez une limite d'indices par salle et préparez ceux qui doivent tomber à un moment précis du scénario."
						points={[
							"Compteur d'indices avec limite par salle",
							"Indices programmés à X minutes restantes ou écoulées",
							"Envoi automatique, ou proposé à valider : aucun son tant que vous n'avez pas accepté",
							"Chaque message peut compter, ou non, comme un indice",
						]}
						glow="rgba(251,191,36,0.16)"
						media={
							<AppFrame>
								<Shot shot={shots.scheduled} onOpen={onOpenShot} />
							</AppFrame>
						}
					/>

					<FeatureRow
						reverse
						icon={Trophy}
						eyebrow="Fin de partie"
						title="Victoire, classement et débrief"
						text="Terminez la partie en un clic, enregistrez le temps de l'équipe et retrouvez toutes vos statistiques dans le classement."
						points={[
							"Nom d'équipe et bouton « Sauvegarder le temps »",
							"Top 10 des meilleurs temps de chaque salle",
							"Taux de réussite, meilleur temps, indices par partie",
							"Journal horodaté de chaque partie, exportable pour le débrief",
						]}
						media={
							<AppFrame>
								<Shot shot={shots.ranking} onOpen={onOpenShot} />
							</AppFrame>
						}
					/>
				</div>
			</div>
		</section>
	);
}
