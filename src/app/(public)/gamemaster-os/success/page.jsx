"use client";

import Footer from "@/components/Footer";
import { Eyebrow } from "@/components/GameMasterOS/ui";
import NavBar from "@/components/Header/NavBar";
import { motion, useReducedMotion } from "framer-motion";
import {
	AlertTriangle,
	ArrowLeft,
	Check,
	Clock,
	Copy,
	Download,
	KeyRound,
	Mail,
	XCircle,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

/* Étapes d'activation : correspondent à l'application (badge « Version Gratuite » en bas de la barre latérale). */
const activationSteps = [
	{
		title: "Ouvrez GameMaster OS",
		text: "Installez l'application si ce n'est pas encore fait, puis lancez-la.",
	},
	{
		title: "Cliquez sur « Version Gratuite »",
		text: "Le badge se trouve en bas de la barre latérale, à gauche.",
	},
	{
		title: "Entrez votre email et votre clé",
		text: "Utilisez l'email de l'achat, collez la clé, puis cliquez sur « Activer ». Une connexion Internet est nécessaire pour l'activation.",
	},
];

function PageShell({ children, glow = "rgba(37,99,235,0.14)" }) {
	return (
		<>
			<NavBar />
			<main className="gmos-page relative min-h-screen overflow-x-clip px-6 pt-32 pb-24 md:pt-40">
				<div
					className="pointer-events-none absolute inset-x-0 top-0 h-[600px]"
					style={{
						background: `radial-gradient(ellipse at 50% 0%, ${glow}, transparent 60%)`,
					}}
					aria-hidden="true"
				/>
				<div
					className="gmos-grid-bg pointer-events-none absolute inset-0"
					aria-hidden="true"
				/>
				<div className="relative">{children}</div>
			</main>
			<Footer />
		</>
	);
}

function SuccessContent() {
	const searchParams = useSearchParams();
	const reduce = useReducedMotion();
	const [licenseKey, setLicenseKey] = useState("");
	const [email, setEmail] = useState("");
	const [copied, setCopied] = useState(false);
	const [loading, setLoading] = useState(true);
	const [errorType, setErrorType] = useState(null); // 'expired', 'limitReached', 'notFound'
	const [errorMessage, setErrorMessage] = useState("");
	const [viewsRemaining, setViewsRemaining] = useState(null);
	const [latestVersion, setLatestVersion] = useState(null);

	const handleDownload = () => {
		if (!latestVersion?.id) return;
		fetch("/api/versions", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ versionId: latestVersion.id }),
			keepalive: true,
		}).catch(() => {});
	};

	useEffect(() => {
		fetch("/api/versions?latest=true")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => data && setLatestVersion(data))
			.catch(() => {});

		const sessionId = searchParams.get("session_id");
		if (!sessionId) {
			setErrorType("notFound");
			setLoading(false);
			return;
		}

		const verifyPayment = async () => {
			try {
				const res = await fetch(`/api/verify-payment`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ sessionId }),
				});
				const data = await res.json();

				if (data.success) {
					setLicenseKey(data.licenseKey);
					setEmail(data.email);
					setViewsRemaining(data.viewsRemaining);
				} else if (data.expired) {
					setErrorType("expired");
					setErrorMessage(data.message);
				} else if (data.limitReached) {
					setErrorType("limitReached");
					setErrorMessage(data.message);
				} else {
					setErrorType("notFound");
				}
			} catch {
				setErrorType("notFound");
			} finally {
				setLoading(false);
			}
		};

		verifyPayment();
	}, [searchParams]);

	const copyToClipboard = async () => {
		try {
			await navigator.clipboard.writeText(licenseKey);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Presse-papiers indisponible : la clé reste sélectionnable à la main.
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

	if (loading) {
		return (
			<PageShell>
				<div
					className="flex min-h-[50vh] flex-col items-center justify-center"
					role="status"
				>
					<div className="h-12 w-12 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
					<p className="mt-4 text-zinc-400">Vérification du paiement…</p>
				</div>
			</PageShell>
		);
	}

	if (!licenseKey) {
		const errorContent = {
			expired: {
				Icon: Clock,
				tone: "text-amber-300 border-amber-400/30 bg-amber-400/10",
				title: "Lien expiré",
				description:
					errorMessage ||
					"Ce lien a expiré. Votre clé de licence vous a été envoyée par email lors de votre achat.",
			},
			limitReached: {
				Icon: AlertTriangle,
				tone: "text-orange-300 border-orange-400/30 bg-orange-400/10",
				title: "Limite de consultations atteinte",
				description:
					errorMessage ||
					"Vous avez atteint le nombre maximum de consultations de cette page. Votre clé de licence vous a été envoyée par email.",
			},
			notFound: {
				Icon: XCircle,
				tone: "text-red-300 border-red-400/30 bg-red-400/10",
				title: "Paiement introuvable",
				description:
					"Le paiement n'a pas pu être vérifié. Si vous pensez qu'il s'agit d'une erreur, contactez-moi via le formulaire de contact.",
			},
		};
		const content = errorContent[errorType] || errorContent.notFound;
		const showMailHint =
			errorType === "expired" || errorType === "limitReached";

		return (
			<PageShell glow="rgba(255,255,255,0.05)">
				<motion.div
					{...appear(0)}
					className="mx-auto max-w-md pt-6 text-center"
				>
					<div
						className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border ${content.tone}`}
					>
						<content.Icon className="h-9 w-9" aria-hidden="true" />
					</div>
					<h1 className="font-gmos text-3xl font-bold text-white">
						{content.title}
					</h1>
					<p className="mt-4 text-zinc-400">{content.description}</p>

					{showMailHint && (
						<p className="gmos-card mt-6 flex items-center justify-center gap-2 p-4 text-sm text-zinc-300">
							<Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
							Vérifiez votre boîte mail pour retrouver votre clé.
						</p>
					)}

					<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
						<Link href="/gamemaster-os" className="gmos-btn-ghost">
							<ArrowLeft className="h-4 w-4" aria-hidden="true" />
							Retour à GameMaster OS
						</Link>
						<Link href="/contact" className="gmos-btn-primary">
							Me contacter
						</Link>
					</div>
				</motion.div>
			</PageShell>
		);
	}

	return (
		<PageShell glow="rgba(16,185,129,0.12)">
			<div className="mx-auto max-w-3xl">
				{/* En-tête : même vert que l'écran « Victoire » de l'application */}
				<motion.div {...appear(0)} className="mb-12 text-center">
					<motion.div
						initial={reduce ? false : { scale: 0.6, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{
							delay: 0.15,
							type: "spring",
							stiffness: 260,
							damping: 18,
						}}
						className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10"
					>
						<Check className="h-10 w-10 text-emerald-400" aria-hidden="true" />
					</motion.div>
					<Eyebrow className="mb-3">Paiement confirmé</Eyebrow>
					<h1 className="font-gmos text-4xl font-bold text-white md:text-5xl">
						Merci pour votre achat !
					</h1>
					<p className="mt-4 text-lg text-zinc-400">
						Votre licence GameMaster OS est prête. Il ne reste qu&apos;à
						l&apos;activer dans l&apos;application.
					</p>
				</motion.div>

				{/* Clé de licence */}
				<motion.section
					{...appear(0.1)}
					className="relative mb-6 overflow-hidden rounded-2xl border-2 border-blue-500/60 bg-linear-to-b from-blue-600/12 to-[#121215] p-7 shadow-[0_30px_70px_-35px_rgba(37,99,235,0.6)] md:p-8"
				>
					<div className="mb-5 flex items-center gap-3">
						<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
							<KeyRound className="h-5 w-5" aria-hidden="true" />
						</span>
						<h2 className="font-gmos text-2xl font-bold text-white">
							Votre clé de licence
						</h2>
					</div>

					<div className="mb-4 rounded-xl border border-dashed border-blue-400/40 bg-black/40 p-6">
						<p className="text-center font-mono text-2xl font-bold tracking-[0.15em] break-all text-white select-all md:text-3xl">
							{licenseKey}
						</p>
					</div>

					<button
						type="button"
						onClick={copyToClipboard}
						className="gmos-btn-ghost w-full cursor-pointer"
						aria-live="polite"
					>
						{copied ? (
							<>
								<Check
									className="h-5 w-5 text-emerald-400"
									aria-hidden="true"
								/>
								<span className="text-emerald-400">Clé copiée</span>
							</>
						) : (
							<>
								<Copy className="h-5 w-5" aria-hidden="true" />
								Copier la clé
							</>
						)}
					</button>

					<p className="mt-5 flex items-start gap-2 text-sm text-zinc-400">
						<Mail
							className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
							aria-hidden="true"
						/>
						<span>
							Une copie de cette clé et votre facture ont été envoyées à{" "}
							<strong className="text-zinc-200">{email}</strong>.
						</span>
					</p>

					{viewsRemaining !== null && viewsRemaining <= 3 && (
						<p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm text-amber-100">
							<AlertTriangle
								className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
								aria-hidden="true"
							/>
							<span>
								Cette page ne peut plus être consultée que{" "}
								<strong>{viewsRemaining} fois</strong>. Conservez bien votre
								clé.
							</span>
						</p>
					)}
				</motion.section>

				{/* Activation */}
				<motion.section {...appear(0.18)} className="gmos-card mb-6 p-7 md:p-8">
					<h2 className="font-gmos mb-6 text-2xl font-bold text-white">
						Activer votre licence
					</h2>
					<ol className="space-y-5">
						{activationSteps.map((step, i) => (
							<li key={step.title} className="flex gap-4">
								<span className="font-gmos flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-bold text-white">
									{i + 1}
								</span>
								<div>
									<h3 className="font-semibold text-white">{step.title}</h3>
									<p className="mt-0.5 text-sm text-zinc-400">{step.text}</p>
								</div>
							</li>
						))}
					</ol>
				</motion.section>

				{/* Téléchargement */}
				<motion.section
					{...appear(0.26)}
					className="gmos-card flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-8"
				>
					<div>
						<h2 className="font-gmos text-xl font-bold text-white">
							Pas encore installé ?
						</h2>
						<p className="mt-1 text-sm text-zinc-400">
							{latestVersion?.version
								? `Version ${latestVersion.version} · Windows 10 et 11`
								: "Windows 10 et 11"}
						</p>
					</div>
					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href={latestVersion?.downloadUrl || "/gamemaster-os/versions"}
							onClick={handleDownload}
							download={latestVersion?.downloadUrl ? true : undefined}
							className="gmos-btn-primary"
						>
							<Download className="h-5 w-5" aria-hidden="true" />
							Télécharger
						</a>
						<Link href="/gamemaster-os" className="gmos-btn-ghost">
							Page GameMaster OS
						</Link>
					</div>
				</motion.section>

				<p className="mt-8 text-center text-sm text-zinc-500">
					Une question ?{" "}
					<Link
						href="/contact"
						className="font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline"
					>
						Contactez-moi
					</Link>
				</p>
			</div>
		</PageShell>
	);
}

export default function SuccessPage() {
	return (
		<Suspense
			fallback={
				<div className="flex min-h-screen items-center justify-center bg-[#09090b]">
					<div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
				</div>
			}
		>
			<SuccessContent />
		</Suspense>
	);
}
