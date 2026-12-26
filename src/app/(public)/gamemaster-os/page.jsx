"use client";

import Footer from "@/components/Footer";
import {
	FaqSection,
	FinalCTA,
	GameMasterOSStructuredData,
	GameplaySection,
	HeroSection,
	ImageZoomModal,
	InstallationSection,
	PricingSection,
	ProSection,
	ToolsGrid,
} from "@/components/GameMasterOS";
import NavBar from "@/components/Header/NavBar";
import { useCallback, useEffect, useState } from "react";

export default function GameMasterOSPage() {
	const [pricing, setPricing] = useState(null);
	const [loadingPricing, setLoadingPricing] = useState(true);
	const [latestVersion, setLatestVersion] = useState(null);
	const [zoomedImage, setZoomedImage] = useState(null);

	useEffect(() => {
		fetch("/api/pricing")
			.then((res) => res.json())
			.then(setPricing)
			.catch((error) => console.error("Error fetching pricing:", error))
			.finally(() => setLoadingPricing(false));

		fetch("/api/versions?latest=true")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => data && setLatestVersion(data))
			.catch((error) => console.error("Error fetching version:", error));
	}, []);

	const openShot = useCallback((shot) => setZoomedImage(shot), []);
	const closeShot = useCallback(() => setZoomedImage(null), []);

	return (
		<>
			<GameMasterOSStructuredData
				pricing={pricing}
				latestVersion={latestVersion}
			/>
			<NavBar />

			<main className="gmos-page relative min-h-screen overflow-x-clip">
				<HeroSection latestVersion={latestVersion} onOpenShot={openShot} />
				<GameplaySection onOpenShot={openShot} />
				<ToolsGrid />
				<ProSection onOpenShot={openShot} />
				<PricingSection
					pricing={pricing}
					loadingPricing={loadingPricing}
					latestVersion={latestVersion}
				/>
				<InstallationSection />
				<FaqSection />
				<FinalCTA latestVersion={latestVersion} />
			</main>

			<ImageZoomModal zoomedImage={zoomedImage} onClose={closeShot} />

			<Footer />
		</>
	);
}
