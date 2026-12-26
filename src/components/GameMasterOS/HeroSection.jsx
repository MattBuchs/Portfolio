"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { playerStates, shots } from "./content";
import { AppFrame, PhoneFrame, Shot, useDownloadTracker } from "./ui";

export default function HeroSection({ latestVersion, onOpenShot }) {
	const reduce = useReducedMotion();
	const trackDownload = useDownloadTracker(latestVersion);
	const fade = (delay) =>
		reduce
			? {}
			: {
					initial: { opacity: 0, y: 16 },
					animate: { opacity: 1, y: 0 },
					transition: {
						duration: 0.6,
						ease: [0.22, 1, 0.36, 1],
						delay,
					},
				};

	return (
		<section className="relative overflow-hidden px-6 pt-36 pb-12 md:pt-44 lg:pb-28">
			{/* Lumière d'ambiance, comme sur l'écran joueurs */}
			<div
				className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(ellipse_at_50%_15%,rgba(37,99,235,0.18),transparent_58%)]"
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute top-[520px] right-0 h-[500px] w-[700px] bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.07),transparent_65%)]"
				aria-hidden="true"
			/>
			<div
				className="gmos-grid-bg pointer-events-none absolute inset-0"
				aria-hidden="true"
			/>

			<div className="relative mx-auto max-w-6xl text-center">
				<motion.div {...fade(0)}>
					<Image
						src="/img/logo_gamemaster-os_white.png"
						alt="GameMaster OS"
						width={220}
						height={80}
						priority
						className="mx-auto mb-8 h-auto w-44 md:w-52"
					/>
				</motion.div>

				<motion.h1
					{...fade(0.1)}
					className="font-gmos mx-auto max-w-4xl text-5xl leading-[1.05] font-bold text-white md:text-7xl"
				>
					Le poste de pilotage{" "}
					<span className="text-blue-400">des Game Masters</span>
				</motion.h1>

				<motion.p
					{...fade(0.15)}
					className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl"
				>
					Chrono, indices, sons et écran joueurs immersif : tout ce
					qu&apos;il faut pour mener une partie d&apos;escape game,
					depuis un seul PC Windows.
				</motion.p>

				<motion.div
					{...fade(0.2)}
					className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"
				>
					<a
						href={
							latestVersion?.downloadUrl ||
							"/gamemaster-os/versions"
						}
						onClick={trackDownload}
						download={latestVersion?.downloadUrl ? true : undefined}
						className="gmos-btn-primary px-7 text-lg"
					>
						<Download className="h-5 w-5" aria-hidden="true" />
						Télécharger gratuitement
					</a>
					<a href="#pricing" className="gmos-btn-ghost px-7 text-lg">
						Voir les offres PRO
					</a>
				</motion.div>

				<motion.p
					{...fade(0.25)}
					className="mt-5 text-sm text-zinc-500"
				>
					Gratuit pour 1 salle · Windows 10 et 11 · Fonctionne hors
					ligne ·{" "}
					<Link
						href="/gamemaster-os/versions"
						className="text-zinc-400 underline-offset-4 hover:text-white hover:underline"
					>
						Notes de version
					</Link>
				</motion.p>
			</div>

			{/* Aperçu : pilotage, écran joueurs et téléphone */}
			<motion.div
				initial={reduce ? false : { opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{
					duration: 0.8,
					ease: [0.22, 1, 0.36, 1],
					delay: 0.3,
				}}
				className="relative mx-auto mt-16 max-w-6xl md:mt-20"
			>
				<div className="md:px-16">
					<AppFrame title="GameMaster OS — Le Manoir Maudit">
						<Shot
							shot={shots.cockpit}
							onOpen={onOpenShot}
							priority
							sizes="(max-width: 1200px) 100vw, 1000px"
						/>
					</AppFrame>
				</div>

				{/* Écran joueurs (TV) */}
				<div className="absolute -bottom-12 -left-4 hidden w-[32%] lg:block">
					<div className="rounded-lg border border-white/10 bg-black p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
						<Image
							src={playerStates[0].shot.src}
							alt={playerStates[0].shot.alt}
							width={playerStates[0].shot.width}
							height={playerStates[0].shot.height}
							sizes="400px"
							className="block h-auto w-full rounded"
						/>
					</div>
					<p className="mt-3 text-center text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
						Écran joueurs
					</p>
				</div>

				{/* Téléphone */}
				<div className="absolute -right-4 -bottom-16 hidden w-[14%] lg:block">
					<PhoneFrame>
						<Image
							src={shots.phone.src}
							alt={shots.phone.alt}
							width={shots.phone.width}
							height={shots.phone.height}
							sizes="200px"
							className="block h-auto w-full"
						/>
					</PhoneFrame>
					<p className="mt-3 text-center text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
						Téléphone
					</p>
				</div>
			</motion.div>
		</section>
	);
}
