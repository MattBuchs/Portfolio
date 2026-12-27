import Footer from "@/components/Footer";
import LegalDocument, {
	LegalPage,
} from "@/components/GameMasterOS/LegalDocument";
import NavBar from "@/components/Header/NavBar";
import { licenseEn, licenseFr } from "@/lib/gamemasterLegal";

export const metadata = {
	title: "Contrat de licence - GameMaster OS",
	description: "Contrat de licence d'utilisation du logiciel GameMaster OS.",
	alternates: { canonical: "https://matt-buchs.me/gamemaster-os/licence" },
};

export default function LicensePage() {
	return (
		<>
			<NavBar />
			<LegalPage>
				<p className="mb-8 text-sm">
					<a
						href="#english"
						className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
						lang="en"
					>
						English version
					</a>
				</p>
				<LegalDocument document={licenseFr} />
				<hr className="my-16 border-white/10" />
				<LegalDocument document={licenseEn} id="english" lang="en" as="h2" />
			</LegalPage>
			<Footer />
		</>
	);
}
