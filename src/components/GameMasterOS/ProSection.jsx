"use client";

import {
	Check,
	Image as ImageIcon,
	Infinity as InfinityIcon,
	LayoutGrid,
	Palette,
	Smartphone,
	Speaker,
	Volume2,
} from "lucide-react";
import Image from "next/image";
import { shots } from "./content";
import {
	AppFrame,
	PhoneFrame,
	ProBadge,
	Reveal,
	SectionHeader,
	Shot,
} from "./ui";

const extras = [
	{ icon: InfinityIcon, text: "Salles et phrases illimitées" },
	{ icon: Palette, text: "Tous les thèmes et l'éditeur de thème" },
	{ icon: ImageIcon, text: "Votre logo sur l'écran joueurs" },
	{ icon: Volume2, text: "Sons d'ambiance et import de vos mp3" },
	{ icon: Speaker, text: "Une sortie audio par salle" },
];

export default function ProSection({ onOpenShot }) {
	return (
		<section id="pro" className="relative overflow-hidden px-6 py-28">
			<div
				className="pointer-events-none absolute inset-x-0 top-1/3 h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.06),transparent_65%)]"
				aria-hidden="true"
			/>
			<div className="relative mx-auto max-w-6xl">
				<SectionHeader
					eyebrow="Version PRO"
					title="Pensé pour les centres à plusieurs salles"
					intro="Pilotez toutes vos salles depuis un seul PC, et gardez la main même en vous déplaçant dans le bâtiment."
				/>

				<div className="grid gap-6 lg:grid-cols-5">
					{/* Plusieurs salles */}
					<Reveal className="lg:col-span-3">
						<article className="gmos-card flex h-full flex-col overflow-hidden">
							<div className="p-8 pb-6">
								<div className="mb-4 flex items-center gap-3">
									<LayoutGrid
										className="h-6 w-6 text-amber-300"
										aria-hidden="true"
									/>
									<ProBadge />
								</div>
								<h3 className="font-gmos text-2xl font-bold text-white md:text-3xl">
									Plusieurs salles en même temps
								</h3>
								<p className="mt-3 leading-relaxed text-zinc-400">
									Chaque salle a son onglet avec son chrono, son écran joueurs
									et ses enceintes. Une alarme qui sonne dans une salle en
									arrière-plan est signalée sur son onglet.
								</p>
							</div>
							<div className="mt-auto px-8">
								<AppFrame className="rounded-b-none border-b-0">
									<Shot
										shot={shots.multiroom}
										onOpen={onOpenShot}
										sizes="(max-width: 1024px) 100vw, 640px"
									/>
								</AppFrame>
							</div>
						</article>
					</Reveal>

					{/* Téléphone */}
					<Reveal delay={0.1} className="lg:col-span-2">
						<article className="gmos-card flex h-full flex-col overflow-hidden">
							<div className="p-8 pb-6">
								<div className="mb-4 flex items-center gap-3">
									<Smartphone
										className="h-6 w-6 text-amber-300"
										aria-hidden="true"
									/>
									<ProBadge />
								</div>
								<h3 className="font-gmos text-2xl font-bold text-white md:text-3xl">
									Pilotage depuis un téléphone
								</h3>
								<p className="mt-3 leading-relaxed text-zinc-400">
									Scannez le QR code affiché par le PC : le téléphone
									s&apos;associe tout seul. Chrono, messages, indices, alarme et
									fin de partie, sans application à installer.
								</p>
							</div>
							<div className="relative mt-auto flex items-end justify-center gap-4 px-8">
								<button
									type="button"
									onClick={() => onOpenShot(shots.phone)}
									className="gmos-focus w-[46%] max-w-[210px] cursor-zoom-in"
									aria-label={`Agrandir : ${shots.phone.label}`}
								>
									<PhoneFrame className="rounded-b-none border-b-0 pb-0">
										<Image
											src={shots.phone.src}
											alt={shots.phone.alt}
											width={shots.phone.width}
											height={shots.phone.height}
											sizes="220px"
											className="block h-auto w-full"
										/>
									</PhoneFrame>
								</button>
							</div>
						</article>
					</Reveal>
				</div>

				{/* Association par QR code + sécurité */}
				<Reveal className="mt-6">
					<div className="gmos-card grid items-center gap-8 overflow-hidden p-8 md:grid-cols-2">
						<div>
							<h3 className="font-gmos text-2xl font-bold text-white">
								Associé en un scan, protégé par un code
							</h3>
							<ul className="mt-5 space-y-3 text-zinc-300">
								{[
									"Fonctionne sur le Wi-Fi de l'établissement, sans compte ni cloud",
									"Code d'association valable 5 minutes, utilisable une seule fois",
									"Chaque téléphone associé peut être retiré en un clic",
									"Plusieurs téléphones possibles, synchronisés avec le PC",
								].map((item) => (
									<li key={item} className="flex items-start gap-3">
										<Check
											className="mt-1 h-4 w-4 shrink-0 text-amber-300"
											aria-hidden="true"
										/>
										{item}
									</li>
								))}
							</ul>
						</div>
						<AppFrame>
							<Shot
								shot={shots.remoteSettings}
								onOpen={onOpenShot}
								sizes="(max-width: 768px) 100vw, 520px"
							/>
						</AppFrame>
					</div>
				</Reveal>

				{/* Le reste du PRO */}
				<Reveal className="mt-6">
					<ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
						{extras.map((extra) => (
							<li
								key={extra.text}
								className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-sm text-zinc-300"
							>
								<extra.icon
									className="h-5 w-5 shrink-0 text-amber-300"
									aria-hidden="true"
								/>
								{extra.text}
							</li>
						))}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}
