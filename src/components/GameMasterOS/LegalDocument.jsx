import Link from "next/link";

const LINK = /(https:\/\/[^\s)]+[^\s).,;:]|[\w.+-]+@[\w-]+\.[\w.]+\w)/g;
const linkClass = "text-blue-400 underline underline-offset-4 hover:text-blue-300";

/** Rend cliquables les adresses du texte. */
function RichText({ children }) {
	return children.split(LINK).map((part, i) => {
		if (i % 2 === 0) return part;
		return (
			<a
				key={i}
				href={part.startsWith("https://") ? part : `mailto:${part}`}
				className={`${linkClass} break-words`}
			>
				{part}
			</a>
		);
	});
}

/** Texte contractuel (voir lib/gamemasterLegal.js). */
export default function LegalDocument({ document, id, lang, as: Title = "h1" }) {
	const Section = Title === "h1" ? "h2" : "h3";
	return (
		<article id={id} lang={lang} className="scroll-mt-28">
			<header className="mb-10 border-b border-white/10 pb-8">
				<p className="mb-3 text-sm font-semibold text-blue-400">
					{document.subtitle}
				</p>
				<Title className="font-gmos text-4xl font-bold text-white">
					{document.title}
				</Title>
				<p className="mt-4 text-sm text-zinc-400">{document.updated}</p>
			</header>
			<div className="space-y-10">
				{document.sections.map((section) => (
					<section key={section.title}>
						<Section className="font-gmos mb-3 text-xl font-semibold text-white">
							{section.title}
						</Section>
						<div className="space-y-3 leading-relaxed text-zinc-300">
							{section.body.map((block, i) =>
								Array.isArray(block) ? (
									<ul key={i} className="list-disc space-y-1.5 pl-6">
										{block.map((item) => (
											<li key={item}>
												<RichText>{item}</RichText>
											</li>
										))}
									</ul>
								) : (
									<p key={i}>
										<RichText>{block}</RichText>
									</p>
								),
							)}
						</div>
					</section>
				))}
			</div>
		</article>
	);
}

export function LegalPage({ children }) {
	return (
		<main className="gmos-page min-h-screen px-6 pt-32 pb-24 md:pt-40">
			<div className="mx-auto max-w-3xl">
				<Link
					href="/gamemaster-os"
					className="mb-8 inline-block text-sm font-semibold text-zinc-400 hover:text-white"
				>
					← GameMaster OS
				</Link>
				{children}
			</div>
		</main>
	);
}
