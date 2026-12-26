import { Barlow } from "next/font/google";

// Police de titres proche de celle de l'application (Bahnschrift, réservée à Windows)
const gmosDisplay = Barlow({
	weight: ["500", "600", "700"],
	variable: "--font-gmos-display",
	subsets: ["latin"],
	display: "swap",
});

const TITLE = "GameMaster OS - Logiciel de Gestion pour Escape Games";
const DESCRIPTION =
	"Le logiciel Windows des game masters d'escape game : chrono, indices et indices programmés, sons, écran joueurs immersif, classement, plusieurs salles en même temps et pilotage depuis un téléphone. Gratuit pour une salle.";
const OG_IMAGE = "https://matt-buchs.me/img/screenshots/v2/og.jpg";

export const metadata = {
	title: TITLE,
	description: DESCRIPTION,
	keywords: [
		"escape game",
		"game master",
		"logiciel escape room",
		"gestion escape game",
		"chronomètre escape game",
		"timer escape game",
		"indices escape room",
		"écran joueurs escape game",
		"logiciel game master",
		"GameMaster OS",
		"escape room software",
	],
	alternates: {
		canonical: "https://matt-buchs.me/gamemaster-os",
	},
	openGraph: {
		type: "website",
		locale: "fr_FR",
		url: "https://matt-buchs.me/gamemaster-os",
		title: TITLE,
		description: DESCRIPTION,
		siteName: "Matt Buchs",
		images: [
			{
				url: OG_IMAGE,
				width: 1200,
				height: 630,
				alt: "GameMaster OS - Écran de pilotage d'une partie d'escape game",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: TITLE,
		description: DESCRIPTION,
		images: [OG_IMAGE],
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function GameMasterOSLayout({ children }) {
	return <div className={gmosDisplay.variable}>{children}</div>;
}
