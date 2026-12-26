"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Crown, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useCallback } from "react";

/** Apparition discrète au défilement (une seule fois, désactivée si l'utilisateur réduit les animations). */
export function Reveal({ children, delay = 0, className = "" }) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduce ? false : { opacity: 0, y: 18 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-80px" }}
			transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
		>
			{children}
		</motion.div>
	);
}

/** Petit sur-titre en capitales espacées, comme dans l'application. */
export function Eyebrow({ children, className = "" }) {
	return (
		<p
			className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400 ${className}`}
		>
			<span className="h-px w-6 bg-blue-500" aria-hidden="true" />
			{children}
		</p>
	);
}

export function SectionHeader({ eyebrow, title, intro, align = "center" }) {
	const centered = align === "center";
	return (
		<Reveal
			className={`mb-14 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}
		>
			{eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
			<h2 className="font-gmos text-4xl font-bold leading-tight text-white md:text-5xl">
				{title}
			</h2>
			{intro && (
				<p className="mt-5 text-lg leading-relaxed text-zinc-400">{intro}</p>
			)}
		</Reveal>
	);
}

export function ProBadge({ className = "" }) {
	return (
		<span
			className={`inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-amber-300 ${className}`}
		>
			<Crown className="h-3 w-3" aria-hidden="true" />
			PRO
		</span>
	);
}

/** Cadre de fenêtre Windows autour d'une capture de l'application. */
export function AppFrame({
	title = "GameMaster OS",
	children,
	className = "",
}) {
	return (
		<div
			className={`overflow-hidden rounded-xl border border-white/10 bg-[#111114] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}
		>
			<div className="flex h-8 items-center justify-between border-b border-white/5 bg-[#0c0c0f] pl-3 text-[11px] text-zinc-500">
				<span className="flex items-center gap-2">
					<span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
					{title}
				</span>
				<span className="flex h-full" aria-hidden="true">
					<span className="flex w-10 items-center justify-center">
						<span className="h-px w-2.5 bg-zinc-500" />
					</span>
					<span className="flex w-10 items-center justify-center">
						<span className="h-2.5 w-2.5 border border-zinc-500" />
					</span>
					<span className="flex w-10 items-center justify-center text-sm leading-none">
						×
					</span>
				</span>
			</div>
			{children}
		</div>
	);
}

/** Capture cliquable : ouvre la vue agrandie. */
export function Shot({
	shot,
	onOpen,
	priority = false,
	sizes,
	className = "",
}) {
	const image = (
		<Image
			src={shot.src}
			alt={shot.alt}
			width={shot.width}
			height={shot.height}
			priority={priority}
			sizes={sizes || "(max-width: 1024px) 100vw, 900px"}
			className={`block h-auto w-full ${className}`}
		/>
	);
	if (!onOpen) return image;
	return (
		<button
			type="button"
			onClick={() => onOpen(shot)}
			className="gmos-focus group relative block w-full cursor-zoom-in text-left"
			aria-label={`Agrandir : ${shot.label}`}
		>
			{image}
			<span className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950/70 text-zinc-200 opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
				<Maximize2 className="h-4 w-4" aria-hidden="true" />
			</span>
		</button>
	);
}

/** Cadre de téléphone autour de la capture de la page de pilotage mobile. */
export function PhoneFrame({ children, className = "" }) {
	return (
		<div
			className={`rounded-[2.2rem] border border-white/15 bg-[#050506] p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ${className}`}
		>
			<div className="overflow-hidden rounded-[1.7rem]">{children}</div>
		</div>
	);
}

/** Compte le téléchargement de la dernière version (statistiques de l'admin). */
export function useDownloadTracker(latestVersion) {
	return useCallback(() => {
		if (!latestVersion?.id) return;
		fetch("/api/versions", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ versionId: latestVersion.id }),
			keepalive: true,
		}).catch(() => {});
	}, [latestVersion]);
}
