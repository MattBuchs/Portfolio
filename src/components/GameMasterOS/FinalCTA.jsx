"use client";

import { Crown, Download } from "lucide-react";
import { Reveal, useDownloadTracker } from "./ui";

export default function FinalCTA({ latestVersion }) {
	const trackDownload = useDownloadTracker(latestVersion);

	return (
		<section className="relative px-6 py-28">
			<Reveal className="mx-auto max-w-4xl">
				<div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-[#0e1830] px-8 py-16 text-center md:px-16">
					<div
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.35),transparent_65%)]"
						aria-hidden="true"
					/>
					<div className="relative">
						<p className="font-gmos text-6xl font-bold tracking-wider text-white/90 tabular-nums md:text-7xl">
							60 : 00
						</p>
						<h2 className="font-gmos mt-6 text-3xl font-bold text-white md:text-4xl">
							Prêt pour votre prochaine partie ?
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
							Installez la version gratuite et testez-la dans votre salle, sans
							compte ni carte bancaire.
						</p>
						<div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
							<a
								href={latestVersion?.downloadUrl || "/gamemaster-os/versions"}
								onClick={trackDownload}
								download={latestVersion?.downloadUrl ? true : undefined}
								className="gmos-btn-primary px-7 text-lg"
							>
								<Download className="h-5 w-5" aria-hidden="true" />
								Télécharger gratuitement
							</a>
							<a href="#pricing" className="gmos-btn-ghost px-7 text-lg">
								<Crown className="h-5 w-5" aria-hidden="true" />
								Passer à la version PRO
							</a>
						</div>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
