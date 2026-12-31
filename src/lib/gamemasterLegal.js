/**
 * Textes contractuels de GameMaster OS : CGV et contrat de licence (FR, EN).
 *
 * TERMS_VERSION est enregistrée dans Stripe avec chaque achat : changez-la à
 * chaque modification des textes, et gardez les anciennes versions (Git).
 * Le contrat de licence est aussi affiché par l'installeur de l'application
 * (build/license_fr.txt et license_en.txt) : modifiez les deux ensemble.
 *
 * Dans `body`, une chaîne est un paragraphe, un tableau est une liste.
 */
export const TERMS_VERSION = "2026-12-31";
const UPDATED_FR = "31 décembre 2026";

export const salesTerms = {
	title: "Conditions générales de vente",
	subtitle: "Licences GameMaster OS",
	updated: `En vigueur depuis le ${UPDATED_FR}`,
	sections: [
		{
			title: "1. Vendeur",
			body: [
				"GameMaster OS est édité et vendu par Matt Buchs, entrepreneur individuel (EI), 4 rue de Soutet, 25300 Arçon, France, SIRET 939 480 224 00012 (le « Vendeur »).",
				"Contact : mattbuchs25@gmail.com, 06 64 93 52 94.",
			],
		},
		{
			title: "2. Objet et champ d'application",
			body: [
				"Ces conditions s'appliquent à toute vente en ligne d'une licence payante du logiciel GameMaster OS (le « Logiciel »).",
				"La vente est réservée aux professionnels : entreprises, entrepreneurs, associations et organismes qui achètent pour les besoins de leur activité (le « Client »). En passant commande, le Client déclare agir à ce titre. Une personne qui souhaite acheter à des fins personnelles doit contacter le Vendeur avant toute commande.",
				"La commande vaut acceptation de ces conditions et du contrat de licence (https://matt-buchs.me/gamemaster-os/licence), dans leur version affichée au jour de l'achat. Elles prévalent sur les conditions d'achat du Client, sauf accord écrit du Vendeur.",
			],
		},
		{
			title: "3. Offres",
			body: [
				"Les fonctions de chaque offre sont décrites sur https://matt-buchs.me/gamemaster-os. Deux licences payantes sont proposées, chacune par abonnement annuel ou par achat définitif :",
				[
					"PRO : installation sur 1 ordinateur ;",
					"Entreprise (aussi nommée « Business » ou « Enterprise ») : installation sur 3 ordinateurs.",
				],
				"La version gratuite permet de vérifier, avant l'achat, que le Logiciel convient au Client et fonctionne sur son matériel. Configuration requise : ordinateur sous Windows 10 ou 11, 64 bits. L'activation se fait par Internet, ou avec un fichier de licence téléchargé depuis un autre appareil.",
			],
		},
		{
			title: "4. Prix",
			body: [
				"Les prix sont indiqués en euros sur la page de paiement et correspondent au montant total à payer. Le Vendeur bénéficie de la franchise en base de TVA : TVA non applicable.",
				"L'achat définitif donne lieu à un paiement unique. L'abonnement est payable d'avance, pour un an. Le prix applicable est celui affiché au moment de la commande. Un code promotionnel ne s'applique que s'il est saisi avant le paiement ; pour un abonnement, il ne réduit que la première année.",
			],
		},
		{
			title: "5. Commande et paiement",
			body: [
				"Le Client choisit une offre, indique ses coordonnées, accepte ces conditions, puis paie par carte bancaire sur la page sécurisée de Stripe. Le contrat est conclu lorsque le paiement est confirmé. Le Vendeur n'a pas accès au numéro complet de la carte.",
				"Le prix est payable en totalité à la commande, sans escompte. En s'abonnant, le Client autorise le prélèvement du prix sur sa carte à chaque renouvellement. Si une somme reste due après son échéance, par exemple après un accord de paiement sur facture, le Client professionnel doit, de plein droit et sans rappel, des pénalités de retard au taux de trois fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire de 40 € pour frais de recouvrement.",
			],
		},
		{
			title: "6. Livraison de la licence",
			body: [
				"Le Logiciel se télécharge sur le site. Après le paiement, la clé de licence s'affiche sur la page de confirmation et est envoyée avec la facture à l'adresse email indiquée lors de la commande. Le Client vérifie l'exactitude de cette adresse, qui sert aussi à l'activation.",
				"Si la clé n'est pas reçue dans les 24 heures, le Client vérifie ses courriers indésirables puis contacte le Vendeur, qui la lui renvoie. Si la clé ne peut pas être fournie, la commande est remboursée.",
			],
		},
		{
			title: "7. Abonnement annuel",
			body: [
				"Durée : l'abonnement commence le jour du paiement et dure un an. Il est ensuite renouvelé automatiquement pour des périodes d'un an, sauf résiliation.",
				"Rappel : le Vendeur informe le Client par email, entre trois mois et un mois avant l'échéance, de la date limite de résiliation, de la date du renouvellement et de son prix. Si le Client agit en dehors de son activité professionnelle, par exemple une association, et n'a pas reçu ce rappel, il peut mettre fin à l'abonnement gratuitement et à tout moment à compter du renouvellement ; les sommes payées pour la période restante lui sont remboursées.",
				"Résiliation : le Client peut résilier à tout moment sur https://matt-buchs.me/gamemaster-os/abonnement, ou par email. La résiliation prend effet à la fin de l'année payée. Jusque-là, les fonctions payantes restent disponibles, sans remboursement de la période restante.",
				"Prix : le prix reste le même à chaque renouvellement. Toute hausse est annoncée par email au moins 45 jours avant l'échéance et ne s'applique qu'à la période suivante. Le Client qui la refuse peut résilier avant cette date.",
				"Paiement refusé : le Client en est informé par email et le prélèvement peut être représenté. Les fonctions payantes restent disponibles pendant 30 jours après l'échéance. Sans paiement dans ce délai, l'abonnement peut être arrêté.",
				"Prolongation dans le Logiciel : après chaque renouvellement, l'ordinateur doit se connecter à Internet au moins une fois, ou recevoir un nouveau fichier de licence, dans les 30 jours suivant l'échéance.",
				"Fin : le Logiciel repasse en version gratuite, sans interrompre une partie en cours. Les données du Client restent sur son ordinateur.",
			],
		},
		{
			title: "8. Absence de rétractation et remboursement",
			body: [
				"La vente étant conclue entre professionnels, le droit de rétractation prévu par le Code de la consommation ne s'applique pas. Une licence livrée n'est ni reprise ni échangée, sauf dans les cas prévus par ces conditions ou par la loi.",
				"Si un défaut empêche d'utiliser une fonction essentielle du Logiciel sur un matériel conforme, le Client le signale avec les informations utiles pour le reproduire. Le Vendeur le corrige ou propose une solution dans un délai raisonnable. À défaut, le Client peut demander la fin du contrat et le remboursement de la licence.",
				"Tout remboursement met fin à la licence et désactive la clé. Il est effectué par le moyen de paiement utilisé lors de l'achat.",
			],
		},
		{
			title: "9. Mises à jour et support",
			body: [
				"Les mises à jour du Logiciel publiées par le Vendeur sont incluses dans le prix, pendant toute la durée de l'abonnement s'il s'agit d'un abonnement. Le Vendeur ne s'engage ni sur leur fréquence, ni sur l'ajout de fonctions précises. Un nouveau produit commercialisé séparément n'est pas inclus.",
				"Le support est assuré par email, en français, les jours ouvrés, dans les meilleurs délais. Les demandes des titulaires d'une licence Entreprise sont traitées en priorité. Le support ne comprend ni l'intervention sur place, ni la formation, ni la configuration du matériel ou du réseau du Client.",
			],
		},
		{
			title: "10. Obligations du Client",
			body: [
				[
					"garder sa clé de licence confidentielle et signaler toute utilisation anormale ;",
					"respecter le contrat de licence et le nombre d'ordinateurs autorisés ;",
					"sauvegarder régulièrement ses données, avec la fonction prévue dans le Logiciel ;",
					"tester le Logiciel et ses mises à jour avant une utilisation avec du public, et prévoir une solution de secours pour ses parties.",
				],
			],
		},
		{
			title: "11. Responsabilité",
			body: [
				"Le Vendeur est tenu à une obligation de moyens. Il ne répond pas des dommages causés par une utilisation contraire à la documentation ou au contrat de licence, par le matériel, le réseau ou les contenus du Client, ou par un service tiers.",
				"Dans les limites permises par la loi, le Vendeur ne répond pas des pertes de chiffre d'affaires, de clientèle, de données ou d'image, et sa responsabilité totale au titre d'une licence est limitée au prix payé par le Client pour cette licence, ou au prix de l'année en cours pour un abonnement.",
				"Ces limites ne s'appliquent ni aux dommages corporels, ni en cas de faute lourde ou intentionnelle, ni dans les autres cas où la loi les interdit.",
			],
		},
		{
			title: "12. Force majeure",
			body: [
				"Aucune partie n'est responsable d'un retard ou d'une inexécution dus à un cas de force majeure au sens de l'article 1218 du Code civil. La partie concernée prévient l'autre dès que possible.",
			],
		},
		{
			title: "13. Données personnelles",
			body: [
				"Les données de commande et d'activation sont traitées pour exécuter la vente, gérer la licence, assurer le support et respecter les obligations comptables. Le détail et les droits des personnes figurent dans la politique de confidentialité : https://matt-buchs.me/privacyPolicy.",
			],
		},
		{
			title: "14. Réclamations, droit applicable et litiges",
			body: [
				"Toute réclamation est adressée à mattbuchs25@gmail.com. Les parties recherchent d'abord une solution amiable pendant 30 jours, sauf urgence.",
				"Ces conditions sont soumises au droit français. À défaut d'accord amiable, les litiges entre commerçants relèvent des tribunaux compétents de Besançon. Dans les autres cas, le tribunal compétent est désigné par la loi.",
			],
		},
		{
			title: "15. Dispositions diverses",
			body: [
				"La version applicable est celle acceptée lors de l'achat. Une modification ultérieure ne concerne que les nouvelles commandes et, si elle est annoncée par email au moins 45 jours avant l'échéance, les renouvellements d'abonnement. Si une clause est annulée, les autres restent valables. Seule la version française fait foi.",
			],
		},
	],
};

export const licenseFr = {
	title: "Contrat de licence",
	subtitle: "Logiciel GameMaster OS",
	updated: `En vigueur depuis le ${UPDATED_FR}`,
	sections: [
		{
			title: "1. Parties et acceptation",
			body: [
				"Ce contrat lie Matt Buchs, entrepreneur individuel (EI), 4 rue de Soutet, 25300 Arçon, France, SIRET 939 480 224 00012 (l'« Éditeur »), et toute personne ou organisation qui installe ou utilise GameMaster OS (l'« Utilisateur »).",
				"Installer, activer ou utiliser le logiciel GameMaster OS (le « Logiciel ») vaut acceptation de ce contrat. En cas de désaccord, il ne faut pas l'installer ni l'utiliser. L'achat d'une licence est également soumis aux conditions générales de vente : https://matt-buchs.me/gamemaster-os/cgv.",
			],
		},
		{
			title: "2. Droits accordés",
			body: [
				"L'Éditeur accorde à l'Utilisateur un droit non exclusif d'installer et d'utiliser le Logiciel, dans le monde entier, pour les besoins de ses propres salles et événements, y compris dans le cadre de son activité commerciale. Le Logiciel est concédé sous licence : aucun droit de propriété n'est transféré.",
				[
					"Version gratuite : utilisable sans limite de durée ni de nombre d'ordinateurs, avec les limites de fonctions indiquées sur le site.",
					"Licence PRO : fonctions payantes sur 1 ordinateur.",
					"Licence Entreprise : fonctions payantes sur 3 ordinateurs.",
				],
				"Une licence achetée définitivement est accordée pour toute la durée légale de protection du Logiciel. Une licence par abonnement est accordée pour la période payée, renouvelable selon les conditions générales de vente. Les écrans des joueurs et les téléphones utilisés pour le pilotage ne comptent pas comme des ordinateurs.",
			],
		},
		{
			title: "3. Activation et changement d'ordinateur",
			body: [
				"L'activation d'une licence payante demande l'email de l'achat, la clé de licence et une connexion Internet, ou un fichier de licence téléchargé depuis un autre appareil. Elle associe la licence à l'ordinateur. Le Logiciel fonctionne ensuite hors connexion.",
				"Pour un abonnement, la date de fin est enregistrée sur l'ordinateur. Après chaque renouvellement, une connexion à Internet ou un nouveau fichier de licence est nécessaire dans les 30 jours suivant l'échéance. Sans cela, ou après une résiliation, le Logiciel repasse en version gratuite. Il est interdit de modifier la date de l'ordinateur pour prolonger une licence.",
				"L'Utilisateur peut transférer sa licence vers un autre ordinateur depuis la page Contact du Logiciel. Le changement de nom ou de composants de l'ordinateur peut demander une nouvelle activation. Si l'ancien ordinateur n'est plus accessible, l'Éditeur peut libérer l'installation sur demande. Il peut refuser des transferts répétés qui servent à dépasser le nombre d'ordinateurs autorisés.",
				"La licence ne peut pas être revendue, louée ou prêtée séparément. Elle peut suivre l'établissement en cas de cession de celui-ci, après information écrite de l'Éditeur et si le cédant cesse d'utiliser le Logiciel.",
			],
		},
		{
			title: "4. Utilisations interdites",
			body: [
				"Sauf accord écrit de l'Éditeur ou droit accordé par la loi, il est interdit de :",
				[
					"copier le Logiciel au-delà des installations autorisées et d'une copie de sauvegarde ;",
					"vendre, louer, distribuer le Logiciel ou partager une clé de licence ;",
					"modifier, décompiler ou désassembler le Logiciel ;",
					"contourner les limites de la version gratuite ou le système de licence ;",
					"retirer les mentions de propriété.",
				],
				"Ces interdictions ne limitent pas les droits reconnus par l'article L. 122-6-1 du Code de la propriété intellectuelle, notamment pour l'interopérabilité.",
			],
		},
		{
			title: "5. Contenus",
			body: [
				"Les salles, textes, sons, images, vidéos et logos ajoutés par l'Utilisateur restent sous sa responsabilité. Il doit disposer des droits nécessaires, y compris pour leur diffusion au public.",
				"Les sons et visuels fournis avec le Logiciel ne peuvent être utilisés que dans le Logiciel. Ils ne peuvent pas être extraits ni redistribués.",
			],
		},
		{
			title: "6. Mises à jour",
			body: [
				"Le Logiciel recherche les mises à jour, les télécharge et les installe à sa fermeture ou avec l'accord de l'Utilisateur. Ce contrat s'applique aux mises à jour. L'Éditeur peut faire évoluer le Logiciel, notamment pour sa sécurité ou sa compatibilité.",
			],
		},
		{
			title: "7. Données et connexions Internet",
			body: [
				"Les salles, réglages, classements, journaux de partie et fichiers importés sont enregistrés sur l'ordinateur de l'Utilisateur. Le Logiciel ne les envoie pas à l'Éditeur. Le pilotage par téléphone passe par le réseau local.",
				"Quand Internet est disponible, le Logiciel se connecte :",
				[
					"au serveur de l'Éditeur pour activer, vérifier ou transférer une licence : clé, email et identifiant technique de l'ordinateur, calculé à partir de son nom et de ses caractéristiques ;",
					"au site de l'Éditeur et à GitHub pour les mises à jour ;",
					"à Google et Cloudflare pour vérifier que la connexion fonctionne.",
				],
				"Ces services reçoivent l'adresse IP de la connexion, comme pour toute visite d'un site. L'Utilisateur est responsable des données personnelles qu'il saisit, par exemple un nom d'équipe. Détails : https://matt-buchs.me/privacyPolicy.",
			],
		},
		{
			title: "8. Sécurité des joueurs",
			body: [
				"Le Logiciel est un outil d'animation. Ce n'est ni un dispositif de sécurité, ni un système d'alarme, d'évacuation ou de surveillance.",
				"L'ouverture des portes, l'évacuation, l'alerte et la surveillance des joueurs ne doivent jamais dépendre du Logiciel. L'Utilisateur doit prévoir des moyens indépendants et respecter les règles applicables à son établissement.",
			],
		},
		{
			title: "9. Garantie et responsabilité",
			body: [
				"L'Éditeur apporte un soin raisonnable au Logiciel, mais ne garantit pas un fonctionnement sans interruption ni erreur, ni la compatibilité avec tous les matériels. La version gratuite est fournie en l'état. Pour les licences payantes, les recours en cas de défaut sont prévus par les conditions générales de vente.",
				"Dans les limites permises par la loi, l'Éditeur ne répond pas des pertes d'exploitation, de clientèle ou de données, et sa responsabilité totale est limitée au prix payé pour la licence concernée, ou au prix de l'année en cours pour un abonnement.",
				"Ces limites ne s'appliquent ni aux dommages corporels, ni en cas de faute lourde ou intentionnelle, ni dans les autres cas où la loi les interdit.",
			],
		},
		{
			title: "10. Durée et fin du contrat",
			body: [
				"L'Utilisateur peut mettre fin au contrat à tout moment en désinstallant le Logiciel, sans remboursement de ce seul fait.",
				"En cas de manquement grave, l'Éditeur peut mettre fin à la licence si le manquement n'est pas corrigé dans les 15 jours suivant un avertissement par email. Une clé obtenue par fraude, ou dont le paiement a été remboursé ou annulé, peut être désactivée sans délai.",
				"À la fin d'une licence payante, le Logiciel repasse en version gratuite. Les données de l'Utilisateur restent sur son ordinateur.",
			],
		},
		{
			title: "11. Composants tiers",
			body: [
				"Le Logiciel contient des composants tiers, dont Electron et Chromium, soumis à leurs propres licences. Celles-ci prévalent pour ces composants.",
			],
		},
		{
			title: "12. Dispositions générales",
			body: [
				"Ce contrat est soumis au droit français. À défaut d'accord amiable, les litiges entre commerçants relèvent des tribunaux compétents de Besançon. Dans les autres cas, le tribunal compétent est désigné par la loi.",
				"Si l'Utilisateur est un consommateur, rien dans ce contrat ne le prive des droits que la loi lui accorde de façon impérative.",
				"Si une clause est annulée, les autres restent valables. La version française fait foi. Contact : mattbuchs25@gmail.com.",
			],
		},
	],
};

export const licenseEn = {
	title: "License agreement",
	subtitle: "GameMaster OS software",
	updated: "Effective December 31, 2026. Translation for information: the French version prevails.",
	sections: [
		{
			title: "1. Parties and acceptance",
			body: [
				"This agreement is between Matt Buchs, sole trader (entrepreneur individuel, EI), 4 rue de Soutet, 25300 Arçon, France, SIRET 939 480 224 00012 (the “Publisher”), and any person or organization that installs or uses GameMaster OS (the “User”).",
				"Installing, activating or using the GameMaster OS software (the “Software”) means accepting this agreement. If you do not agree, do not install or use it. License purchases are also subject to the terms of sale (in French): https://matt-buchs.me/gamemaster-os/cgv.",
			],
		},
		{
			title: "2. Rights granted",
			body: [
				"The Publisher grants the User a non-exclusive, worldwide right to install and use the Software for the User's own rooms and events, including as part of a commercial activity. The Software is licensed, not sold: no ownership is transferred.",
				[
					"Free version: no limit on duration or number of computers, with the feature limits shown on the website.",
					"PRO license: paid features on 1 computer.",
					"Enterprise license: paid features on 3 computers.",
				],
				"A license bought outright is granted for the full legal term of protection of the Software. A subscription license is granted for the period paid, renewable under the terms of sale. Player screens and phones used as remotes do not count as computers.",
			],
		},
		{
			title: "3. Activation and changing computers",
			body: [
				"Activating a paid license requires the purchase email, the license key and an Internet connection, or a license file downloaded from another device. It links the license to the computer. The Software then works offline.",
				"For a subscription, the end date is stored on the computer. After each renewal, an Internet connection or a new license file is needed within 30 days of the due date. Otherwise, or after cancellation, the Software returns to the free version. Changing the computer's date to extend a license is prohibited.",
				"The User can transfer the license to another computer from the Contact page of the Software. Renaming the computer or changing its components may require a new activation. If the old computer is no longer accessible, the Publisher can release the installation on request. The Publisher may refuse repeated transfers used to exceed the number of allowed computers.",
				"The license may not be resold, rented or lent separately. It may follow the business if the business is sold, after written notice to the Publisher and provided the seller stops using the Software.",
			],
		},
		{
			title: "4. Prohibited uses",
			body: [
				"Except with the Publisher's written consent or where the law allows it, the User may not:",
				[
					"copy the Software beyond the allowed installations and one backup copy;",
					"sell, rent or distribute the Software, or share a license key;",
					"modify, decompile or disassemble the Software;",
					"bypass the limits of the free version or the licensing system;",
					"remove ownership notices.",
				],
				"These restrictions do not limit the rights granted by article L. 122-6-1 of the French Intellectual Property Code, in particular for interoperability.",
			],
		},
		{
			title: "5. Content",
			body: [
				"Rooms, texts, sounds, images, videos and logos added by the User remain the User's responsibility. The User must hold the necessary rights, including for public use.",
				"Sounds and visuals supplied with the Software may only be used within the Software. They may not be extracted or redistributed.",
			],
		},
		{
			title: "6. Updates",
			body: [
				"The Software checks for updates, downloads them and installs them when it closes or with the User's consent. This agreement applies to updates. The Publisher may change the Software, in particular for security or compatibility.",
			],
		},
		{
			title: "7. Data and Internet connections",
			body: [
				"Rooms, settings, rankings, game logs and imported files are stored on the User's computer. The Software does not send them to the Publisher. Phone control uses the local network.",
				"When the Internet is available, the Software connects to:",
				[
					"the Publisher's server to activate, check or transfer a license: key, email and a technical computer identifier derived from its name and characteristics;",
					"the Publisher's website and GitHub for updates;",
					"Google and Cloudflare to check that the connection works.",
				],
				"These services receive the connection's IP address, as with any website visit. The User is responsible for any personal data they enter, such as a team name. Details: https://matt-buchs.me/privacyPolicy.",
			],
		},
		{
			title: "8. Player safety",
			body: [
				"The Software is an entertainment tool. It is not a safety device, nor an alarm, evacuation or monitoring system.",
				"Opening doors, evacuation, emergency alerts and player supervision must never depend on the Software. The User must provide independent means and comply with the rules that apply to their venue.",
			],
		},
		{
			title: "9. Warranty and liability",
			body: [
				"The Publisher takes reasonable care with the Software but does not guarantee that it will run without interruption or error, or on all hardware. The free version is provided as is. For paid licenses, remedies for defects are set out in the terms of sale.",
				"To the extent permitted by law, the Publisher is not liable for loss of business, customers or data, and total liability is limited to the price paid for the license concerned, or the price of the current year for a subscription.",
				"These limits do not apply to bodily injury, gross negligence or wilful misconduct, or wherever the law prohibits them.",
			],
		},
		{
			title: "10. Term and termination",
			body: [
				"The User may end this agreement at any time by uninstalling the Software, which does not in itself give rise to a refund.",
				"In the event of a serious breach, the Publisher may end the license if the breach is not remedied within 15 days of a warning by email. A key obtained by fraud, or whose payment has been refunded or cancelled, may be deactivated immediately.",
				"When a paid license ends, the Software returns to the free version. The User's data stays on their computer.",
			],
		},
		{
			title: "11. Third-party components",
			body: [
				"The Software contains third-party components, including Electron and Chromium, subject to their own licenses, which prevail for those components.",
			],
		},
		{
			title: "12. General provisions",
			body: [
				"This agreement is governed by French law. Failing an amicable settlement, disputes between merchants fall under the competent courts of Besançon, France. In other cases, the competent court is determined by law.",
				"If the User is a consumer, nothing in this agreement removes the mandatory rights granted by law.",
				"If a clause is void, the others remain valid. The French version prevails. Contact: mattbuchs25@gmail.com.",
			],
		},
	],
};
