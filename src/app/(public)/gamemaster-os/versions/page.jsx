"use client";

import Footer from "@/components/Footer";
import { Eyebrow, Reveal } from "@/components/GameMasterOS/ui";
import NavBar from "@/components/Header/NavBar";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
	ArrowLeft,
	Calendar,
	ChevronDown,
	Crown,
	Download,
	FileText,
	HardDrive,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/* Mise en forme des notes de version (Markdown), aux couleurs de l'application. */
const markdownComponents = {
	h1: ({ node, ...props }) => (
		<h3
			className="font-gmos mt-6 mb-3 text-2xl font-bold text-white"
			{...props}
		/>
	),
	h2: ({ node, ...props }) => (
		<h3
			className="font-gmos mt-6 mb-3 text-xl font-bold text-white"
			{...props}
		/>
	),
	h3: ({ node, ...props }) => (
		<h4
			className="mt-5 mb-2 text-base font-semibold text-blue-300"
			{...props}
		/>
	),
	h4: ({ node, ...props }) => (
		<h5 className="mt-4 mb-2 font-semibold text-zinc-200" {...props} />
	),
	p: ({ node, ...props }) => (
		<p className="mb-3 leading-relaxed text-zinc-300" {...props} />
	),
	ul: ({ node, ...props }) => (
		<ul
			className="mb-4 list-disc space-y-1.5 pl-5 marker:text-blue-400"
			{...props}
		/>
	),
	ol: ({ node, ...props }) => (
		<ol
			className="mb-4 list-decimal space-y-1.5 pl-5 marker:text-blue-400"
			{...props}
		/>
	),
	li: ({ node, ...props }) => (
		<li className="pl-1 leading-relaxed text-zinc-300" {...props} />
	),
	a: ({ node, ...props }) => (
		<a
			className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
			target="_blank"
			rel="noopener noreferrer"
			{...props}
		/>
	),
	strong: ({ node, ...props }) => (
		<strong className="font-semibold text-white" {...props} />
	),
	em: ({ node, ...props }) => <em className="italic" {...props} />,
	hr: ({ node, ...props }) => (
		<hr className="my-6 border-zinc-700/60" {...props} />
	),
	pre: ({ node, ...props }) => (
		<pre
			className="mb-4 overflow-x-auto rounded-lg bg-zinc-950/80 p-4 text-sm text-zinc-100"
			{...props}
		/>
	),
	code: ({ node, ...props }) => (
		<code
			className="rounded bg-zinc-900/80 px-1.5 py-0.5 font-mono text-[0.85em] text-blue-300"
			{...props}
		/>
	),
	blockquote: ({ node, ...props }) => (
		<blockquote
			className="my-4 rounded-r-lg border-l-4 border-blue-500/60 bg-blue-500/5 py-2 pr-3 pl-4 text-zinc-300"
			{...props}
		/>
	),
	table: ({ node, ...props }) => (
		<div className="my-4 overflow-x-auto">
			<table className="w-full border-collapse text-sm" {...props} />
		</div>
	),
	thead: ({ node, ...props }) => (
		<thead className="bg-zinc-900/70" {...props} />
	),
	th: ({ node, ...props }) => (
		<th
			className="border border-zinc-700/60 px-4 py-2 text-left font-semibold text-blue-300"
			{...props}
		/>
	),
	td: ({ node, ...props }) => (
		<td
			className="border border-zinc-700/60 px-4 py-2 text-zinc-300"
			{...props}
		/>
	),
};

function formatFileSize(bytes) {
	const n = Number(bytes);
	if (!Number.isFinite(n) || n <= 0) return null;
	return `${(n / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`;
}

function formatDate(date) {
	const d = new Date(date);
	if (Number.isNaN(d.getTime())) return null;
	return d.toLocaleDateString("fr-FR", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}

function VersionCard({ version, index, open, onToggle, onDownload }) {
	const reduce = useReducedMotion();
	const date = formatDate(version.releaseDate);
	const size = formatFileSize(version.fileSize);
	const notesId = `notes-${version.id}`;
	const latest = version.isLatest;

	return (
		<li className="relative pl-10 md:pl-14">
			{/* Point de la frise */}
			<span
				className={`absolute top-8 left-[7px] z-10 h-3.5 w-3.5 rounded-full border-2 md:left-[15px] ${
					latest
						? "border-blue-400 bg-blue-500 shadow-[0_0_0_6px_rgba(59,130,246,0.15)]"
						: "border-zinc-600 bg-[#09090b]"
				}`}
				aria-hidden="true"
			/>

			<Reveal delay={Math.min(index, 4) * 0.05}>
				<article
					className={`gmos-card overflow-hidden ${
						latest
							? "border-blue-500/40! shadow-[0_30px_60px_-35px_rgba(37,99,235,0.6)]"
							: ""
					}`}
				>
					<div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-7">
						<div className="min-w-0">
							<div className="flex flex-wrap items-center gap-3">
								<h2 className="font-gmos text-2xl font-bold text-white md:text-3xl">
									Version {version.version}
								</h2>
								{latest && (
									<span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-300">
										Dernière version
									</span>
								)}
							</div>
							<div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-zinc-400">
								{date && (
									<span className="flex items-center gap-1.5">
										<Calendar className="h-4 w-4" aria-hidden="true" />
										{date}
									</span>
								)}
								{size && (
									<span className="flex items-center gap-1.5">
										<HardDrive className="h-4 w-4" aria-hidden="true" />
										{size}
									</span>
								)}
								<span>Windows 10 / 11</span>
							</div>
						</div>

						{version.downloadUrl && (
							<button
								type="button"
								onClick={() => onDownload(version)}
								className={`${
									latest ? "gmos-btn-primary" : "gmos-btn-ghost"
								} shrink-0 cursor-pointer`}
							>
								<Download className="h-5 w-5" aria-hidden="true" />
								Télécharger
							</button>
						)}
					</div>

					{version.releaseNotes && (
						<>
							<button
								type="button"
								onClick={onToggle}
								aria-expanded={open}
								aria-controls={notesId}
								className="gmos-focus flex w-full cursor-pointer items-center justify-between border-t border-zinc-700/50 px-6 py-4 text-left text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-800/40 md:px-7"
							>
								<span className="flex items-center gap-2">
									<FileText
										className="h-4 w-4 text-blue-400"
										aria-hidden="true"
									/>
									{open
										? "Masquer les notes de version"
										: "Voir les notes de version"}
								</span>
								<ChevronDown
									className={`h-5 w-5 text-zinc-400 transition-transform duration-300 ${
										open ? "rotate-180" : ""
									}`}
									aria-hidden="true"
								/>
							</button>

							<AnimatePresence initial={false}>
								{open && (
									<motion.div
										id={notesId}
										key="notes"
										initial={reduce ? false : { height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
										transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
										className="overflow-hidden"
									>
										<div className="gmos-notes border-t border-zinc-700/50 bg-zinc-950/30 px-6 py-6 md:px-8">
											<ReactMarkdown
												remarkPlugins={[remarkGfm]}
												components={markdownComponents}
											>
												{version.releaseNotes}
											</ReactMarkdown>
										</div>
									</motion.div>
								)}
							</AnimatePresence>
						</>
					)}
				</article>
			</Reveal>
		</li>
	);
}

export default function VersionsPage() {
	const [versions, setVersions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	const [expanded, setExpanded] = useState({});

	useEffect(() => {
		let cancelled = false;
		fetch("/api/versions")
			.then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
			.then((data) => {
				if (cancelled) return;
				const list = Array.isArray(data) ? data : [];
				setVersions(list);
				// Les notes de la dernière version sont ouvertes d'office.
				const latest = list.find((v) => v.isLatest) || list[0];
				if (latest) setExpanded({ [latest.id]: true });
			})
			.catch(() => {
				if (!cancelled) setError(true);
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, []);

	const handleDownload = (version) => {
		fetch("/api/versions", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ versionId: version.id }),
			keepalive: true,
		}).catch(() => {});
		window.location.href = version.downloadUrl;
	};

	const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

	return (
		<>
			<NavBar />
			<main className="gmos-page relative min-h-screen overflow-x-clip">
				{/* En-tête */}
				<section className="relative overflow-hidden px-6 pt-36 pb-14 md:pt-44">
					<div
						className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_at_50%_10%,rgba(37,99,235,0.2),transparent_60%)]"
						aria-hidden="true"
					/>
					<div
						className="gmos-grid-bg pointer-events-none absolute inset-0"
						aria-hidden="true"
					/>

					<div className="relative mx-auto max-w-4xl">
						<Link
							href="/gamemaster-os"
							className="gmos-focus inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
						>
							<ArrowLeft className="h-4 w-4" aria-hidden="true" />
							Retour à GameMaster OS
						</Link>

						<Reveal className="mt-10 text-center">
							<Eyebrow className="mb-4">Notes de mise à jour</Eyebrow>
							<h1 className="font-gmos text-5xl font-bold leading-tight text-white md:text-6xl">
								Historique des versions
							</h1>
							<p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
								Toutes les versions de GameMaster OS et ce qu&apos;elles
								apportent. Une fois installée, l&apos;application se met à jour
								toute seule.
							</p>
						</Reveal>
					</div>
				</section>

				{/* Liste des versions */}
				<section className="relative px-6 pb-24">
					<div className="mx-auto max-w-4xl">
						{loading ? (
							<div className="py-16 text-center" role="status">
								<div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
								<p className="mt-4 text-zinc-400">Chargement des versions…</p>
							</div>
						) : error || versions.length === 0 ? (
							<div className="gmos-card p-12 text-center">
								<FileText
									className="mx-auto mb-4 h-12 w-12 text-zinc-600"
									aria-hidden="true"
								/>
								<p className="text-lg text-zinc-300">
									{error
										? "Impossible de charger les versions pour le moment."
										: "Aucune version disponible pour le moment."}
								</p>
								{error && (
									<p className="mt-2 text-sm text-zinc-500">
										Réessayez dans quelques instants.
									</p>
								)}
							</div>
						) : (
							<div className="relative">
								{/* Ligne de la frise */}
								<div
									className="absolute top-4 bottom-4 left-[13px] w-px bg-linear-to-b from-blue-500/60 via-zinc-700/70 to-transparent md:left-[21px]"
									aria-hidden="true"
								/>
								<ol className="relative space-y-6">
									{versions.map((version, index) => (
										<VersionCard
											key={version.id}
											version={version}
											index={index}
											open={!!expanded[version.id]}
											onToggle={() => toggle(version.id)}
											onDownload={handleDownload}
										/>
									))}
								</ol>
							</div>
						)}
					</div>
				</section>

				{/* Appel final */}
				<section className="relative px-6 pb-28">
					<Reveal className="mx-auto max-w-4xl">
						<div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-[#0e1830] px-8 py-14 text-center md:px-16">
							<div
								className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.3),transparent_65%)]"
								aria-hidden="true"
							/>
							<div className="relative">
								<h2 className="font-gmos text-3xl font-bold text-white md:text-4xl">
									Découvrir GameMaster OS
								</h2>
								<p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
									Le pilotage, l&apos;écran joueurs, les indices, le classement
									et les fonctions PRO en détail.
								</p>
								<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
									<Link
										href="/gamemaster-os"
										className="gmos-btn-primary px-7 text-lg"
									>
										Voir la présentation
									</Link>
									<Link
										href="/gamemaster-os#pricing"
										className="gmos-btn-ghost px-7 text-lg"
									>
										<Crown className="h-5 w-5" aria-hidden="true" />
										Voir les offres PRO
									</Link>
								</div>
							</div>
						</div>
					</Reveal>
				</section>
			</main>
			<Footer />
		</>
	);
}
