import Footer from "@/components/Footer";
import LegalDocument, {
	LegalPage,
} from "@/components/GameMasterOS/LegalDocument";
import NavBar from "@/components/Header/NavBar";
import { salesTerms } from "@/lib/gamemasterLegal";

export const metadata = {
	title: "Conditions générales de vente - GameMaster OS",
	description:
		"Conditions générales de vente des licences du logiciel GameMaster OS.",
	alternates: { canonical: "https://matt-buchs.me/gamemaster-os/cgv" },
};

export default function SalesTermsPage() {
	return (
		<>
			<NavBar />
			<LegalPage>
				<LegalDocument document={salesTerms} />
			</LegalPage>
			<Footer />
		</>
	);
}
