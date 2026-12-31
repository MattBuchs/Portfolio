"use client";

import { CreditCard, Download } from "lucide-react";
import { useState } from "react";

const inputClass =
	"w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-zinc-500 transition-colors focus:border-blue-500/70 focus:outline-none focus:ring-2 focus:ring-blue-500/30";
const labelClass = "mb-2 block text-sm font-semibold text-zinc-200";
const PLAN_NAMES = { PRO: "PRO", BUSINESS: "Entreprise" };

const formatDate = (value) =>
	new Date(value).toLocaleDateString("fr-FR", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Europe/Paris",
	});

function statusText(license) {
	if (!license.paidUntil) return "Achat définitif, sans date de fin.";
	const end = formatDate(license.paidUntil);
	if (license.expired) return `Abonnement terminé le ${end}.`;
	if (license.cancelAtPeriodEnd) {
		return `Abonnement résilié : fonctions payantes disponibles jusqu'au ${end}.`;
	}
	if (new Date(license.paidUntil) < new Date()) {
		return `Paiement en attente depuis le ${end}. Vérifiez votre carte bancaire.`;
	}
	return `Abonnement payé jusqu'au ${end}, puis renouvelé automatiquement pour un an.`;
}

/** Espace licence : ouvert avec l'email de l'achat et la clé, sans compte. */
export default function LicensePortal() {
	const [email, setEmail] = useState("");
	const [licenseKey, setLicenseKey] = useState("");
	const [machineId, setMachineId] = useState("");
	const [license, setLicense] = useState(null);
	const [error, setError] = useState("");
	const [notice, setNotice] = useState("");
	const [busy, setBusy] = useState(null); // action en cours

	const call = async (action, extra = {}) => {
		setError("");
		setNotice("");
		setBusy(action);
		try {
			const res = await fetch("/api/license-portal", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, licenseKey, action, ...extra }),
			});
			const data = await res.json();
			if (res.ok) return data;
			setError(data.error || "Une erreur est survenue. Réessayez.");
		} catch {
			setError("Connexion impossible. Vérifiez votre connexion Internet.");
		} finally {
			setBusy(null);
		}
		return null;
	};

	const openLicense = async (event) => {
		event.preventDefault();
		setLicense(await call("status"));
	};

	const openPortal = async () => {
		const data = await call("portal");
		if (data) window.location.href = data.url;
	};

	const downloadFile = async (event) => {
		event.preventDefault();
		const data = await call("file", { machineId });
		if (!data) return;
		const url = URL.createObjectURL(
			new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
		);
		const link = document.createElement("a");
		link.href = url;
		link.download = "licence-gamemaster-os.json";
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
		setNotice(
			"Fichier téléchargé. Copiez-le sur une clé USB, puis importez-le depuis la page Contact de GameMaster OS.",
		);
		const updated = await fetchStatus();
		if (updated) setLicense(updated);
	};

	// Compteur d'installations à jour, sans effacer le message affiché
	const fetchStatus = async () => {
		try {
			const res = await fetch("/api/license-portal", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, licenseKey, action: "status" }),
			});
			return res.ok ? await res.json() : null;
		} catch {
			return null;
		}
	};

	return (
		<>
			<header className="mb-10 border-b border-white/10 pb-8">
				<h1 className="font-gmos text-4xl font-bold text-white">
					Mon abonnement
				</h1>
				<p className="mt-4 text-zinc-400">
					Consultez votre licence, changez de carte bancaire, retrouvez vos
					paiements ou résiliez votre abonnement.
				</p>
			</header>

			{error && (
				<div
					role="alert"
					className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
				>
					{error}
				</div>
			)}
			{notice && (
				<div
					role="status"
					className="mb-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200"
				>
					{notice}
				</div>
			)}

			{!license ? (
				<form onSubmit={openLicense} className="gmos-card space-y-6 p-7 md:p-9">
					<div>
						<label htmlFor="email" className={labelClass}>
							Email de l&apos;achat
						</label>
						<input
							id="email"
							type="email"
							required
							autoComplete="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className={inputClass}
							placeholder="votre@email.com"
						/>
					</div>
					<div>
						<label htmlFor="licenseKey" className={labelClass}>
							Clé de licence
						</label>
						<input
							id="licenseKey"
							type="text"
							required
							autoComplete="off"
							spellCheck={false}
							value={licenseKey}
							onChange={(e) => setLicenseKey(e.target.value.toUpperCase())}
							className={`${inputClass} font-mono`}
							placeholder="XXXX-XXXX-XXXX-XXXX"
						/>
						<p className="mt-1.5 text-xs text-zinc-500">
							Elle figure dans l&apos;email reçu après votre achat.
						</p>
					</div>
					<button
						type="submit"
						disabled={!!busy}
						className="gmos-btn-primary w-full cursor-pointer disabled:opacity-60"
					>
						{busy ? "Vérification…" : "Ouvrir mon espace"}
					</button>
				</form>
			) : (
				<div className="space-y-6">
					<section className="gmos-card p-7 md:p-9">
						<h2 className="font-gmos text-2xl font-bold text-white">
							GameMaster OS {PLAN_NAMES[license.plan] || license.plan}
						</h2>
						<p className="mt-2 text-zinc-300">{statusText(license)}</p>
						<p className="mt-1 text-sm text-zinc-500">
							Installations utilisées : {license.usedInstallations} sur{" "}
							{license.maxUsages}
						</p>
						{license.hasSubscription && (
							<>
								<button
									type="button"
									onClick={openPortal}
									disabled={!!busy}
									className="gmos-btn-primary mt-6 cursor-pointer disabled:opacity-60"
								>
									<CreditCard className="h-4 w-4" aria-hidden="true" />
									{busy === "portal"
										? "Ouverture…"
										: "Gérer ou résilier mon abonnement"}
								</button>
								<p className="mt-3 text-sm text-zinc-500">
									Vous serez redirigé vers la page sécurisée de Stripe. Après
									une résiliation, vous gardez les fonctions payantes
									jusqu&apos;à la fin de l&apos;année payée.
								</p>
							</>
						)}
					</section>

					{!license.expired && (
						<form onSubmit={downloadFile} className="gmos-card p-7 md:p-9">
							<h2 className="font-gmos text-xl font-bold text-white">
								Activer un PC sans Internet
							</h2>
							<p className="mt-2 text-sm text-zinc-400">
								Sur ce PC, ouvrez la page Contact de GameMaster OS et relevez le
								code affiché dans « Ce PC n&apos;a pas Internet ? ». Pour
								prolonger un PC déjà activé, laissez le champ vide.
							</p>
							<label htmlFor="machineId" className={`${labelClass} mt-5`}>
								Code du PC
							</label>
							<input
								id="machineId"
								type="text"
								required={license.usedInstallations === 0}
								autoComplete="off"
								spellCheck={false}
								value={machineId}
								onChange={(e) => setMachineId(e.target.value)}
								className={`${inputClass} font-mono`}
								placeholder="32 chiffres et lettres"
							/>
							<button
								type="submit"
								disabled={!!busy}
								className="gmos-btn-ghost mt-5 cursor-pointer disabled:opacity-60"
							>
								<Download className="h-4 w-4" aria-hidden="true" />
								{busy === "file" ? "Préparation…" : "Télécharger le fichier"}
							</button>
						</form>
					)}

					<button
						type="button"
						onClick={() => {
							setLicense(null);
							setLicenseKey("");
							setMachineId("");
							setNotice("");
							setError("");
						}}
						className="cursor-pointer text-sm font-semibold text-zinc-400 hover:text-white"
					>
						Consulter une autre licence
					</button>
				</div>
			)}
		</>
	);
}
