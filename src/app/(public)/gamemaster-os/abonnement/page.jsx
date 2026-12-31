import Footer from "@/components/Footer";
import LicensePortal from "@/components/GameMasterOS/LicensePortal";
import { LegalPage } from "@/components/GameMasterOS/LegalDocument";
import NavBar from "@/components/Header/NavBar";

export const metadata = {
	title: "Mon abonnement - GameMaster OS",
	description:
		"Consultez votre licence GameMaster OS, gérez ou résiliez votre abonnement et téléchargez un fichier de licence.",
	alternates: { canonical: "https://matt-buchs.me/gamemaster-os/abonnement" },
};

export default function SubscriptionPage() {
	return (
		<>
			<NavBar />
			<LegalPage>
				<LicensePortal />
			</LegalPage>
			<Footer />
		</>
	);
}
