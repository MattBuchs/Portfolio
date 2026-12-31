/**
 * Contenu de la page GameMaster OS : captures de l'application (version 2.1)
 * et questions fréquentes (affichées sur la page et reprises dans les données
 * structurées pour les moteurs de recherche).
 */

const dir = "/img/screenshots/v2";

export const shots = {
	cockpit: {
		src: `${dir}/cockpit.webp`,
		width: 2000,
		height: 1175,
		label: "Écran de pilotage",
		alt: "Écran de pilotage de GameMaster OS pendant une partie : chrono, réglage du temps, message affiché aux joueurs et compteur d'indices",
		description:
			"Le chrono, le réglage du temps, les messages, les indices et les sons de la salle sur un seul écran.",
	},
	scheduled: {
		src: `${dir}/cockpit-scheduled.webp`,
		width: 1400,
		height: 627,
		label: "Indices programmés",
		alt: "Indice programmé à valider avec les boutons Envoyer et Ignorer, et liste des indices programmés de la salle",
		description:
			"Un indice programmé à valider : rien n'est envoyé aux joueurs tant que vous n'avez pas choisi.",
	},
	victory: {
		src: `${dir}/cockpit-victory.webp`,
		width: 2000,
		height: 1175,
		label: "Fin de partie",
		alt: "Carte Victoire avec le temps de jeu, le nombre d'indices et le bouton Sauvegarder le temps",
		description:
			"Victoire ou défaite en un clic, puis « Sauvegarder le temps » pour le classement.",
	},
	ranking: {
		src: `${dir}/ranking.webp`,
		width: 2000,
		height: 1175,
		label: "Classement",
		alt: "Page Classement : statistiques de la salle, meilleurs temps et historique des parties",
		description:
			"Meilleurs temps par salle, taux de réussite, historique et journal de chaque partie.",
	},
	multiroom: {
		src: `${dir}/multiroom.webp`,
		width: 2000,
		height: 1175,
		label: "Plusieurs salles en même temps",
		alt: "Écran de pilotage avec deux onglets de salles en cours, chacun avec son chrono",
		description:
			"Chaque salle a son onglet, son chrono, son écran joueurs et ses sons.",
	},
	remoteSettings: {
		src: `${dir}/settings-remote.webp`,
		width: 1400,
		height: 773,
		label: "Associer un téléphone",
		alt: "Réglage du pilotage depuis un téléphone avec un QR code à scanner et un code d'association",
		description:
			"Scannez le QR code : le téléphone s'associe tout seul, sans compte ni application à installer.",
	},
	phone: {
		src: `${dir}/phone.webp`,
		width: 780,
		height: 1688,
		label: "Pilotage depuis un téléphone",
		alt: "Page de pilotage sur téléphone : onglets des salles, chrono, pause, réglage du temps et message affiché",
		description:
			"Chrono, temps, messages, indices, alarme et fin de partie depuis le téléphone.",
	},
	home: {
		src: `${dir}/home.webp`,
		width: 2000,
		height: 1175,
		label: "Vos salles",
		alt: "Accueil de GameMaster OS avec les cartes des salles",
		description: "Toutes vos salles, prêtes à être lancées.",
	},
};

export const playerStates = [
	{
		id: "running",
		tab: "En jeu",
		shot: {
			src: `${dir}/player.webp`,
			width: 1800,
			height: 1013,
			label: "Écran joueurs en jeu",
			alt: "Écran joueurs : chrono géant, compteur d'indices et message affiché en bas de l'écran",
			description:
				"Chrono géant lisible de loin, message en bas comme un sous-titre, compteur d'indices.",
		},
		text: "Chrono géant lisible de loin, message en bas de l'écran comme un sous-titre, compteur d'indices.",
	},
	{
		id: "critical",
		tab: "Dernière minute",
		shot: {
			src: `${dir}/player-critical.webp`,
			width: 1600,
			height: 900,
			label: "Écran joueurs, dernière minute",
			alt: "Écran joueurs pendant la dernière minute : chrono et lumière d'ambiance rouges",
			description:
				"Le chrono et la lumière d'ambiance passent au rouge pendant la dernière minute.",
		},
		text: "Le chrono passe à l'orange sous 5 minutes, puis au rouge avec une respiration lente pendant la dernière minute.",
	},
	{
		id: "paused",
		tab: "Pause photo",
		shot: {
			src: `${dir}/player-paused.webp`,
			width: 1600,
			height: 900,
			label: "Écran joueurs en pause",
			alt: "Écran joueurs en pause affichant le temps de jeu, pour la photo souvenir",
			description:
				"En pause, l'écran affiche le temps de jeu : idéal pour la photo souvenir.",
		},
		text: "En pause, l'écran affiche le temps de jeu de l'équipe : parfait pour la photo souvenir.",
	},
	{
		id: "victory",
		tab: "Victoire",
		shot: {
			src: `${dir}/player-victory.webp`,
			width: 1600,
			height: 900,
			label: "Écran joueurs, victoire",
			alt: "Écran de victoire : Bravo, nom de l'équipe, temps de sortie et indices utilisés",
			description:
				"Écran de fin avec le nom de l'équipe, son temps et ses indices.",
		},
		text: "Un écran de fin Victoire ou Défaite avec le nom de l'équipe, son temps et ses indices.",
	},
];

export const faq = [
	{
		q: "Faut-il une connexion Internet pour jouer ?",
		a: "Non. GameMaster OS fonctionne entièrement hors ligne pendant les parties. Internet sert à activer une licence payante, à prolonger un abonnement une fois par an et à recevoir les mises à jour. Un PC jamais connecté peut utiliser un fichier de licence apporté sur une clé USB.",
	},
	{
		q: "La version gratuite est-elle limitée dans le temps ?",
		a: "Non. La version gratuite est utilisable sans limite de durée, pour une salle, avec l'écran joueurs, les indices, le classement et le journal de partie.",
	},
	{
		q: "Que se passe-t-il si le PC redémarre en pleine partie ?",
		a: "Au relancement, GameMaster OS propose de reprendre la partie là où elle en était : chrono, indices, nom d'équipe et journal sont conservés.",
	},
	{
		q: "Comment fonctionne le pilotage depuis un téléphone ?",
		a: "Avec la version PRO, vous scannez un QR code affiché par le PC : le téléphone s'associe tout seul et pilote le timer depuis son navigateur, sans application à installer. Le téléphone doit être sur le même Wi-Fi que le PC.",
	},
	{
		q: "Abonnement ou achat définitif : que choisir ?",
		a: "Les fonctions et les mises à jour sont les mêmes. L'abonnement annuel coûte moins cher au départ et se renouvelle chaque année. L'achat définitif se paie une seule fois et devient plus avantageux à partir de la troisième ou de la quatrième année, selon l'offre.",
	},
	{
		q: "Que se passe-t-il si j'arrête l'abonnement ?",
		a: "Vous le résiliez en ligne quand vous voulez et gardez les fonctions payantes jusqu'à la fin de l'année payée. L'application repasse ensuite en version gratuite, jamais pendant une partie, et vos salles restent sur votre PC.",
	},
	{
		q: "Mes salles sont-elles conservées lors des mises à jour ?",
		a: "Oui. Les mises à jour sont installées par-dessus sans toucher à vos données. Vous pouvez aussi exporter une sauvegarde complète pour changer de PC.",
	},
	{
		q: "Sur combien d'ordinateurs puis-je installer GameMaster OS ?",
		a: "La version gratuite s'installe partout. La licence PRO est valable sur un poste, la licence Entreprise sur trois. Une licence peut être transférée vers un nouveau PC.",
	},
];

/* Fonctions des offres payantes : partagées par les tarifs et la page de paiement. */
export const proFeatures = [
	"Salles et phrases illimitées",
	"Plusieurs salles en même temps",
	"Pilotage depuis un téléphone",
	"Tous les thèmes et éditeur de thème",
	"Votre logo sur l'écran joueurs",
	"Sons d'ambiance et import de mp3",
	"Mises à jour incluses",
];

export const businessFeatures = [
	"Installation sur 3 postes",
	"Support prioritaire",
];
