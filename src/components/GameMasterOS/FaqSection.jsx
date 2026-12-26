"use client";

import { ChevronDown } from "lucide-react";
import { faq } from "./content";
import { Reveal, SectionHeader } from "./ui";

export default function FaqSection() {
	return (
		<section
			id="faq"
			className="relative border-t border-white/5 bg-[#0e0e11] px-6 py-28"
		>
			<div className="mx-auto max-w-3xl">
				<SectionHeader eyebrow="Questions fréquentes" title="Bon à savoir" />
				<Reveal>
					<div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10">
						{faq.map((item) => (
							<details key={item.q} className="gmos-faq group bg-white/[0.02]">
								<summary className="gmos-focus flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white transition-colors hover:bg-white/[0.03]">
									{item.q}
									<ChevronDown
										className="gmos-faq-chevron h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200"
										aria-hidden="true"
									/>
								</summary>
								<p className="px-6 pb-6 leading-relaxed text-zinc-400">
									{item.a}
								</p>
							</details>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}
