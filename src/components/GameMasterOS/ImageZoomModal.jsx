"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

export default function ImageZoomModal({ zoomedImage, onClose }) {
	// Échap ferme la vue agrandie
	useEffect(() => {
		if (!zoomedImage) return undefined;
		const onKey = (e) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [zoomedImage, onClose]);

	const tall = zoomedImage && zoomedImage.height > zoomedImage.width;

	return (
		<AnimatePresence>
			{zoomedImage && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={onClose}
					role="dialog"
					aria-modal="true"
					aria-label={zoomedImage.label}
					className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-[#050506]/90 p-4 backdrop-blur-sm"
				>
					<button
						type="button"
						onClick={onClose}
						className="gmos-focus absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
						aria-label="Fermer"
					>
						<X className="h-5 w-5 text-white" aria-hidden="true" />
					</button>

					<motion.figure
						initial={{ scale: 0.96, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.96, opacity: 0 }}
						transition={{ duration: 0.2 }}
						onClick={(e) => e.stopPropagation()}
						className={`cursor-default overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl ${
							tall ? "w-auto" : "w-full max-w-6xl"
						}`}
					>
						<Image
							src={zoomedImage.src}
							alt={zoomedImage.alt}
							width={zoomedImage.width}
							height={zoomedImage.height}
							sizes="(max-width: 1280px) 100vw, 1280px"
							className={
								tall
									? "block h-[78vh] w-auto"
									: "block h-auto max-h-[78vh] w-full object-contain"
							}
						/>
						<figcaption className="border-t border-white/10 px-6 py-4">
							<p className="font-gmos text-lg font-semibold text-white">
								{zoomedImage.label}
							</p>
							{zoomedImage.description && (
								<p
									className={`mt-1 text-sm text-zinc-400 ${tall ? "max-w-xs" : ""}`}
								>
									{zoomedImage.description}
								</p>
							)}
						</figcaption>
					</motion.figure>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
