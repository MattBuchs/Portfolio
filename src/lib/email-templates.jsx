import {
	Body,
	Container,
	Head,
	Heading,
	Hr,
	Html,
	Img,
	Link,
	Preview,
	Section,
	Text,
} from "@react-email/components";

// ====================================
// STYLES COMMUNS - Design System
// ====================================
const colors = {
	dark900: "#0a0a0b",
	dark800: "#121214",
	dark700: "#1a1a1f",
	dark600: "#24242b",
	amber500: "#f59e0b",
	amber400: "#fbbf24",
	orange500: "#f97316",
	textPrimary: "#fafafa",
	textSecondary: "#a1a1aa",
	textMuted: "#71717a",
	border: "rgba(255, 255, 255, 0.08)",
	buttonText: "#0a0a0b",
};

// Palette de l'application GameMaster OS (emails de licence)
const gmColors = {
	dark900: "#09090b",
	dark800: "#121215",
	dark700: "#18181c",
	dark600: "#27272d",
	amber500: "#2563eb",
	amber400: "#60a5fa",
	orange500: "#3b82f6",
	textPrimary: "#fafafa",
	textSecondary: "#a1a1aa",
	textMuted: "#71717a",
	border: "rgba(148, 163, 184, 0.14)",
	buttonText: "#ffffff",
};

const createStyles = (colors) => ({
	body: {
		backgroundColor: colors.dark900,
		fontFamily:
			'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
		margin: 0,
		padding: 0,
	},
	container: {
		backgroundColor: colors.dark800,
		margin: "40px auto",
		padding: "0",
		borderRadius: "16px",
		border: `1px solid ${colors.dark600}`,
		maxWidth: "600px",
	},
	header: {
		backgroundColor: colors.dark700,
		padding: "32px",
		borderRadius: "16px 16px 0 0",
		textAlign: "center",
		borderBottom: `1px solid ${colors.dark600}`,
	},
	logo: {
		width: "60px",
		height: "60px",
		borderRadius: "12px",
		marginBottom: "16px",
	},
	gmLogo: {
		width: "180px",
		height: "auto",
		margin: "0 auto 20px auto",
		display: "block",
	},
	content: {
		padding: "32px",
	},
	heading: {
		color: colors.textPrimary,
		fontSize: "24px",
		fontWeight: "700",
		margin: "0 0 8px 0",
	},
	subheading: {
		color: colors.textSecondary,
		fontSize: "14px",
		margin: "0",
	},
	text: {
		color: colors.textSecondary,
		fontSize: "15px",
		lineHeight: "24px",
		margin: "0 0 16px 0",
	},
	highlight: {
		color: colors.amber400,
		fontWeight: "600",
	},
	box: {
		backgroundColor: colors.dark700,
		borderRadius: "12px",
		padding: "20px",
		margin: "24px 0",
		border: `1px solid ${colors.dark600}`,
	},
	licenseKey: {
		fontFamily: "monospace",
		fontSize: "20px",
		fontWeight: "700",
		color: colors.amber400,
		letterSpacing: "2px",
		textAlign: "center",
		padding: "16px",
		backgroundColor: colors.dark900,
		borderRadius: "8px",
		border: `1px dashed ${colors.amber500}`,
	},
	button: {
		backgroundColor: colors.amber500,
		color: colors.buttonText,
		padding: "14px 28px",
		borderRadius: "8px",
		textDecoration: "none",
		fontWeight: "600",
		fontSize: "14px",
		display: "inline-block",
		textAlign: "center",
	},
	hr: {
		borderColor: colors.dark600,
		margin: "24px 0",
	},
	footer: {
		padding: "24px 32px",
		backgroundColor: colors.dark700,
		borderRadius: "0 0 16px 16px",
		borderTop: `1px solid ${colors.dark600}`,
	},
	footerText: {
		color: colors.textMuted,
		fontSize: "12px",
		lineHeight: "20px",
		margin: "0",
		textAlign: "center",
	},
	link: {
		color: colors.amber400,
		textDecoration: "none",
	},
	infoRow: {
		display: "flex",
		justifyContent: "space-between",
		padding: "8px 0",
		borderBottom: `1px solid ${colors.dark600}`,
	},
	infoLabel: {
		color: colors.textMuted,
		fontSize: "14px",
	},
	infoValue: {
		color: colors.textPrimary,
		fontSize: "14px",
		fontWeight: "500",
	},
});

const baseStyles = createStyles(colors);
const gmStyles = createStyles(gmColors);

// ====================================
// EMAIL DE CONFIRMATION DE LICENCE
// ====================================
export function LicensePurchaseEmail({
	customerName,
	email,
	licenseKey,
	plan,
	price,
	originalPrice,
	discount,
	promoCode,
	invoiceNumber,
	purchaseDate,
	paidUntil,
}) {
	const formattedDate = new Date(purchaseDate).toLocaleDateString("fr-FR", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});

	const planNames = {
		PRO: "Pro",
		BUSINESS: "Entreprise",
	};

	return (
		<Html>
			<Head />
			<Preview>
				Votre licence GameMaster OS {planNames[plan] || plan} est prête
				!
			</Preview>
			<Body style={gmStyles.body}>
				<Container style={gmStyles.container}>
					{/* Header */}
					<Section style={gmStyles.header}>
						<Img
							src="https://matt-buchs.me/img/logo_gamemaster-os_white.png"
							alt="GameMaster OS"
							style={gmStyles.gmLogo}
						/>
						<Heading style={gmStyles.heading}>
							Merci pour votre achat !
						</Heading>
						<Text style={gmStyles.subheading}>
							Votre licence GameMaster OS est maintenant active
						</Text>
					</Section>

					{/* Content */}
					<Section style={gmStyles.content}>
						<Text style={gmStyles.text}>
							Bonjour{" "}
							<span style={gmStyles.highlight}>
								{customerName}
							</span>
							,
						</Text>
						<Text style={gmStyles.text}>
							Merci d&apos;avoir choisi GameMaster OS ! Votre
							paiement a été confirmé et votre licence est
							maintenant active. Vous trouverez ci-dessous votre
							clé de licence ainsi que votre facture en pièce
							jointe.
						</Text>

						{/* License Key Box */}
						<Section style={gmStyles.box}>
							<Text
								style={{
									...gmStyles.text,
									textAlign: "center",
									marginBottom: "12px",
								}}
							>
								Votre clé de licence :
							</Text>
							<Text style={gmStyles.licenseKey}>
								{licenseKey}
							</Text>
							<Text
								style={{
									...gmStyles.footerText,
									marginTop: "12px",
								}}
							>
								Conservez cette clé précieusement, elle est
								nécessaire pour activer le logiciel.
							</Text>
						</Section>

						{/* Order Details */}
						<Section style={gmStyles.box}>
							<Text
								style={{
									...gmStyles.text,
									fontWeight: "600",
									color: gmColors.textPrimary,
									marginBottom: "16px",
								}}
							>
								Détails de la commande
							</Text>

							<table
								style={{
									width: "100%",
									borderCollapse: "collapse",
								}}
							>
								<tbody>
									<tr>
										<td style={gmStyles.infoLabel}>
											Numéro de facture
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
											}}
										>
											{invoiceNumber}
										</td>
									</tr>
									<tr>
										<td style={gmStyles.infoLabel}>
											Date
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
											}}
										>
											{formattedDate}
										</td>
									</tr>
									<tr>
										<td style={gmStyles.infoLabel}>
											Plan
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
											}}
										>
											GameMaster OS{" "}
											{planNames[plan] || plan}
										</td>
									</tr>
									<tr>
										<td style={gmStyles.infoLabel}>
											Email
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
											}}
										>
											{email}
										</td>
									</tr>
									{promoCode && (
										<tr>
											<td style={gmStyles.infoLabel}>
												Code promo
											</td>
											<td
												style={{
													...gmStyles.infoValue,
													textAlign: "right",
													color: gmColors.amber400,
												}}
											>
												{promoCode} (-
												{discount?.toFixed(2)}€)
											</td>
										</tr>
									)}
									<tr>
										<td
											style={{
												...gmStyles.infoLabel,
												paddingTop: "12px",
												fontWeight: "600",
												color: gmColors.textPrimary,
											}}
										>
											Total payé
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												paddingTop: "12px",
												fontSize: "18px",
												color: gmColors.amber400,
											}}
										>
											{price?.toFixed(2)}€
										</td>
									</tr>
								</tbody>
							</table>
						</Section>

						<Hr style={gmStyles.hr} />

						{paidUntil && (
							<Text style={gmStyles.text}>
								Votre abonnement est payé jusqu&apos;au{" "}
								<span style={gmStyles.highlight}>
									{formatLongDate(paidUntil)}
								</span>
								, puis se renouvelle chaque année au même tarif, sans le
								code promo éventuel. Vous pouvez le résilier à tout moment depuis{" "}
								<Link
									href="https://matt-buchs.me/gamemaster-os/abonnement"
									style={gmStyles.link}
								>
									votre espace licence
								</Link>
								. Connectez ce PC à Internet une fois par an pour prolonger
								la licence.
							</Text>
						)}

						{/* CTA */}
						<Section style={{ textAlign: "center" }}>
							<Text style={gmStyles.text}>
								Prêt à commencer ? Téléchargez GameMaster OS et
								activez votre licence :
							</Text>
							<Link
								href="https://matt-buchs.me/gamemaster-os"
								style={gmStyles.button}
							>
								Télécharger GameMaster OS
							</Link>
						</Section>

						<Hr style={gmStyles.hr} />

						{/* Help */}
						<Text
							style={{
								...gmStyles.footerText,
								textAlign: "left",
							}}
						>
							Besoin d&apos;aide pour l&apos;installation ?
							Consultez notre{" "}
							<Link
								href="https://matt-buchs.me/gamemaster-os#installation"
								style={gmStyles.link}
							>
								guide d&apos;installation
							</Link>{" "}
							ou contactez-moi à l&apos;adresse suivante :{" "}
							<Link
								href="mailto:mattbuchs25@gmail.com"
								style={gmStyles.link}
							>
								mattbuchs25@gmail.com
							</Link>
						</Text>
						<Text
							style={{
								...gmStyles.footerText,
								textAlign: "left",
								marginTop: "12px",
							}}
						>
							Votre achat est soumis aux{" "}
							<Link
								href="https://matt-buchs.me/gamemaster-os/cgv"
								style={gmStyles.link}
							>
								conditions générales de vente
							</Link>{" "}
							et au{" "}
							<Link
								href="https://matt-buchs.me/gamemaster-os/licence"
								style={gmStyles.link}
							>
								contrat de licence
							</Link>{" "}
							acceptés lors de la commande.
						</Text>
					</Section>

					{/* Footer */}
					<Section style={gmStyles.footer}>
						<Text style={gmStyles.footerText}>
							© {new Date().getFullYear()} Matt Buchs - GameMaster
							OS
							<br />
							<Link
								href="https://matt-buchs.me"
								style={gmStyles.link}
							>
								matt-buchs.me
							</Link>
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

// ====================================
// EMAILS D'ABONNEMENT
// ====================================
const formatLongDate = (value) =>
	new Date(value).toLocaleDateString("fr-FR", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Europe/Paris",
	});
const formatAmount = (value) => `${value.toFixed(2).replace(".", ",")} €`;

function SubscriptionEmail({ preview, title, customerName, children, cta }) {
	return (
		<Html lang="fr">
			<Head />
			<Preview>{preview}</Preview>
			<Body style={gmStyles.body}>
				<Container style={gmStyles.container}>
					<Section style={gmStyles.header}>
						<Img
							src="https://matt-buchs.me/img/logo_gamemaster-os_white.png"
							alt="GameMaster OS"
							style={gmStyles.gmLogo}
						/>
						<Heading style={gmStyles.heading}>{title}</Heading>
					</Section>
					<Section style={gmStyles.content}>
						<Text style={gmStyles.text}>Bonjour {customerName},</Text>
						{children}
						<Section style={{ textAlign: "center", margin: "28px 0" }}>
							<Link
								href="https://matt-buchs.me/gamemaster-os/abonnement"
								style={gmStyles.button}
							>
								{cta}
							</Link>
						</Section>
						<Text style={{ ...gmStyles.footerText, textAlign: "left" }}>
							Votre email d&apos;achat et votre clé de licence vous seront
							demandés. Une question ? Écrivez-moi à{" "}
							<Link
								href="mailto:mattbuchs25@gmail.com"
								style={gmStyles.link}
							>
								mattbuchs25@gmail.com
							</Link>
							.
						</Text>
					</Section>
					<Section style={gmStyles.footer}>
						<Text style={gmStyles.footerText}>
							© {new Date().getFullYear()} Matt Buchs - GameMaster OS
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

export function LicenseRenewalEmail({
	customerName,
	amount,
	invoiceNumber,
	paidUntil,
}) {
	return (
		<SubscriptionEmail
			preview="Votre abonnement est prolongé d'un an."
			title="Abonnement renouvelé"
			customerName={customerName}
			cta="Gérer mon abonnement"
		>
			<Text style={gmStyles.text}>
				Votre paiement de {formatAmount(amount)} est confirmé. Votre
				abonnement est prolongé jusqu&apos;au{" "}
				<span style={gmStyles.highlight}>{formatLongDate(paidUntil)}</span>.
				La facture {invoiceNumber} est jointe à cet email.
			</Text>
			<Text style={gmStyles.text}>
				Pour prolonger la licence, ouvrez GameMaster OS une fois avec
				Internet : elle se met à jour toute seule. Si le PC n&apos;est
				jamais connecté, téléchargez un nouveau fichier de licence depuis
				votre espace licence.
			</Text>
		</SubscriptionEmail>
	);
}

export function LicenseRenewalNoticeEmail({ customerName, amount, renewsAt }) {
	return (
		<SubscriptionEmail
			preview={`Renouvellement prévu le ${formatLongDate(renewsAt)}.`}
			title="Votre abonnement sera bientôt renouvelé"
			customerName={customerName}
			cta="Gérer ou résilier mon abonnement"
		>
			<Text style={gmStyles.text}>
				Votre abonnement annuel GameMaster OS sera renouvelé
				automatiquement le{" "}
				<span style={gmStyles.highlight}>{formatLongDate(renewsAt)}</span>,
				pour un an, au prix de {formatAmount(amount)}.
			</Text>
			<Text style={gmStyles.text}>
				Vous n&apos;avez rien à faire pour continuer. Si vous ne souhaitez
				pas le renouveler, résiliez-le avant cette date : vous garderez les
				fonctions payantes jusqu&apos;à la fin de l&apos;année déjà payée.
			</Text>
		</SubscriptionEmail>
	);
}

export function LicensePaymentFailedEmail({ customerName, amount }) {
	return (
		<SubscriptionEmail
			preview="Mettez à jour votre carte pour garder votre abonnement."
			title="Le paiement a échoué"
			customerName={customerName}
			cta="Mettre à jour ma carte"
		>
			<Text style={gmStyles.text}>
				Le paiement de {formatAmount(amount)} pour renouveler votre
				abonnement GameMaster OS n&apos;a pas abouti. La carte a peut-être
				expiré.
			</Text>
			<Text style={gmStyles.text}>
				Vos fonctions payantes restent disponibles pendant 30 jours après
				l&apos;échéance. Mettez votre carte à jour d&apos;ici là : un nouvel
				essai sera fait automatiquement.
			</Text>
		</SubscriptionEmail>
	);
}

// ====================================
// EMAIL DE CONTACT
// ====================================
export function ContactFormEmail({ name, email, subject, message }) {
	return (
		<Html>
			<Head />
			<Preview>
				Nouveau message de {name} - {subject}
			</Preview>
			<Body style={baseStyles.body}>
				<Container style={baseStyles.container}>
					{/* Header */}
					<Section style={baseStyles.header}>
						<Img
							src="https://matt-buchs.me/img/Logo-Skroma.jpg"
							alt="Matt Buchs"
							style={baseStyles.logo}
						/>
						<Heading style={baseStyles.heading}>
							Nouveau message
						</Heading>
						<Text style={baseStyles.subheading}>
							Via le formulaire de contact
						</Text>
					</Section>

					{/* Content */}
					<Section style={baseStyles.content}>
						<Section style={baseStyles.box}>
							<table
								style={{
									width: "100%",
									borderCollapse: "collapse",
								}}
							>
								<tbody>
									<tr>
										<td
											style={{
												...baseStyles.infoLabel,
												paddingBottom: "8px",
											}}
										>
											De
										</td>
										<td
											style={{
												...baseStyles.infoValue,
												textAlign: "right",
												paddingBottom: "8px",
											}}
										>
											{name}
										</td>
									</tr>
									<tr>
										<td
											style={{
												...baseStyles.infoLabel,
												paddingBottom: "8px",
											}}
										>
											Email
										</td>
										<td
											style={{
												...baseStyles.infoValue,
												textAlign: "right",
												paddingBottom: "8px",
											}}
										>
											<Link
												href={`mailto:${email}`}
												style={baseStyles.link}
											>
												{email}
											</Link>
										</td>
									</tr>
									<tr>
										<td style={baseStyles.infoLabel}>
											Sujet
										</td>
										<td
											style={{
												...baseStyles.infoValue,
												textAlign: "right",
											}}
										>
											{subject}
										</td>
									</tr>
								</tbody>
							</table>
						</Section>

						<Text
							style={{
								...baseStyles.text,
								fontWeight: "600",
								color: colors.textPrimary,
							}}
						>
							Message :
						</Text>
						<Section
							style={{
								...baseStyles.box,
								backgroundColor: colors.dark900,
							}}
						>
							<Text
								style={{
									...baseStyles.text,
									whiteSpace: "pre-wrap",
									margin: 0,
								}}
							>
								{message}
							</Text>
						</Section>

						<Section style={{ textAlign: "center" }}>
							<Link
								href={`mailto:${email}?subject=Re: ${subject}`}
								style={baseStyles.button}
							>
								Répondre à {name}
							</Link>
						</Section>
					</Section>

					{/* Footer */}
					<Section style={baseStyles.footer}>
						<Text style={baseStyles.footerText}>
							Message reçu le{" "}
							{new Date().toLocaleDateString("fr-FR", {
								day: "numeric",
								month: "long",
								year: "numeric",
								hour: "2-digit",
								minute: "2-digit",
							})}
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

// ====================================
// EMAIL DE TRANSFERT DE LICENCE
// ====================================
export function LicenseTransferEmail({
	customerName,
	email,
	licenseKey,
	plan,
	remainingUsages,
	machineId,
}) {
	const planNames = {
		PRO: "Pro",
		BUSINESS: "Business",
	};

	return (
		<Html>
			<Head />
			<Preview>
				Votre licence GameMaster OS a été transférée sur un nouvel
				appareil
			</Preview>
			<Body style={gmStyles.body}>
				<Container style={gmStyles.container}>
					{/* Header */}
					<Section style={gmStyles.header}>
						<Img
							src="https://matt-buchs.me/img/logo_gamemaster-os_white.png"
							alt="GameMaster OS"
							style={gmStyles.gmLogo}
						/>
						<Heading style={gmStyles.heading}>
							Transfert de licence
						</Heading>
						<Text style={gmStyles.subheading}>
							Votre licence peut désormais être utilisée sur ce
							nouvel appareil.
						</Text>
					</Section>

					{/* Content */}
					<Section style={gmStyles.content}>
						<Text style={gmStyles.text}>
							Bonjour{" "}
							<span style={gmStyles.highlight}>
								{customerName || "cher client"}
							</span>
							,
						</Text>
						<Text style={gmStyles.text}>
							Votre licence GameMaster OS{" "}
							<strong>{planNames[plan] || plan}</strong> peut
							désormais être utilisée sur ce nouvel appareil.
						</Text>

						{/* Info Box */}
						<Section style={gmStyles.box}>
							<table
								style={{
									width: "100%",
									borderCollapse: "collapse",
								}}
							>
								<tbody>
									<tr>
										<td
											style={{
												...gmStyles.infoLabel,
												paddingBottom: "8px",
											}}
										>
											Licence
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												paddingBottom: "8px",
												fontFamily: "monospace",
												color: gmColors.amber400,
											}}
										>
											{licenseKey}
										</td>
									</tr>
									<tr>
										<td style={gmStyles.infoLabel}>
											Transferts restants
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												color:
													remainingUsages <= 1
														? "#ef4444"
														: gmColors.amber400,
											}}
										>
											{remainingUsages}
										</td>
									</tr>
								</tbody>
							</table>
						</Section>

						{remainingUsages === 1 && (
							<Section
								style={{
									...gmStyles.box,
									backgroundColor: "rgba(239, 68, 68, 0.1)",
									borderColor: "rgba(239, 68, 68, 0.3)",
								}}
							>
								<Text
									style={{
										...gmStyles.text,
										color: "#fca5a5",
										margin: 0,
									}}
								>
									⚠️ Attention : Il ne vous reste plus
									qu&apos;un seul transfert.
								</Text>
							</Section>
						)}

						{remainingUsages <= 0 && (
							<Section
								style={{
									...gmStyles.box,
									backgroundColor: "rgba(239, 68, 68, 0.1)",
									borderColor: "rgba(239, 68, 68, 0.3)",
								}}
							>
								<Text
									style={{
										...gmStyles.text,
										color: "#fca5a5",
										margin: 0,
									}}
								>
									⚠️ Attention : Vous n&apos;avez plus de
									transferts restants.
								</Text>
							</Section>
						)}

						<Hr style={gmStyles.hr} />

						<Text style={gmStyles.footerText}>
							Si vous n&apos;avez pas effectué ce transfert,
							veuillez me contacter immédiatement à{" "}
							<Link
								href="mailto:mattbuchs25@gmail.com"
								style={gmStyles.link}
							>
								mattbuchs25@gmail.com
							</Link>
						</Text>
					</Section>

					{/* Footer */}
					<Section style={gmStyles.footer}>
						<Text style={gmStyles.footerText}>
							© {new Date().getFullYear()} Matt Buchs - GameMaster
							OS
							<br />
							<Link
								href="https://matt-buchs.me"
								style={gmStyles.link}
							>
								matt-buchs.me
							</Link>
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

// ====================================
// EMAIL DE LICENCE CRÉÉE PAR L'ADMIN
// ====================================
export function AdminCreatedLicenseEmail({
	customerName,
	email,
	licenseKey,
	plan,
	maxUsages,
}) {
	const planNames = {
		PRO: "Pro",
		BUSINESS: "Business",
	};

	return (
		<Html>
			<Head />
			<Preview>
				Votre licence GameMaster OS {planNames[plan] || plan} vous a été
				attribuée
			</Preview>
			<Body style={gmStyles.body}>
				<Container style={gmStyles.container}>
					{/* Header */}
					<Section style={gmStyles.header}>
						<Img
							src="https://matt-buchs.me/img/logo_gamemaster-os_white.png"
							alt="GameMaster OS"
							style={gmStyles.gmLogo}
						/>
						<Heading style={gmStyles.heading}>
							Votre licence GameMaster OS
						</Heading>
						<Text style={gmStyles.subheading}>
							Une licence vous a été attribuée
						</Text>
					</Section>

					{/* Content */}
					<Section style={gmStyles.content}>
						<Text style={gmStyles.text}>
							Bonjour{" "}
							<span style={gmStyles.highlight}>
								{customerName}
							</span>
							,
						</Text>
						<Text style={gmStyles.text}>
							Une licence GameMaster OS{" "}
							<strong>{planNames[plan] || plan}</strong> vous a
							été attribuée. Vous trouverez ci-dessous votre clé
							de licence pour activer le logiciel.
						</Text>

						{/* License Key Box */}
						<Section style={gmStyles.box}>
							<Text
								style={{
									...gmStyles.text,
									textAlign: "center",
									marginBottom: "12px",
								}}
							>
								Votre clé de licence :
							</Text>
							<Text style={gmStyles.licenseKey}>
								{licenseKey}
							</Text>
							<Text
								style={{
									...gmStyles.footerText,
									marginTop: "12px",
								}}
							>
								Conservez cette clé précieusement.
							</Text>
						</Section>

						{/* Info Box */}
						<Section style={gmStyles.box}>
							<table
								style={{
									width: "100%",
									borderCollapse: "collapse",
								}}
							>
								<tbody>
									<tr>
										<td
											style={{
												...gmStyles.infoLabel,
												paddingBottom: "8px",
											}}
										>
											Plan
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												paddingBottom: "8px",
											}}
										>
											GameMaster OS{" "}
											{planNames[plan] || plan}
										</td>
									</tr>
									<tr>
										<td
											style={{
												...gmStyles.infoLabel,
												paddingBottom: "8px",
											}}
										>
											Email associé
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												paddingBottom: "8px",
											}}
										>
											{email}
										</td>
									</tr>
									<tr>
										<td style={gmStyles.infoLabel}>
											Installations autorisées
										</td>
										<td
											style={{
												...gmStyles.infoValue,
												textAlign: "right",
												color: gmColors.amber400,
											}}
										>
											{maxUsages}
										</td>
									</tr>
								</tbody>
							</table>
						</Section>

						<Hr style={gmStyles.hr} />

						{/* CTA */}
						<Section style={{ textAlign: "center" }}>
							<Text style={gmStyles.text}>
								Prêt à commencer ? Téléchargez GameMaster OS :
							</Text>
							<Link
								href="https://matt-buchs.me/gamemaster-os"
								style={gmStyles.button}
							>
								Télécharger GameMaster OS
							</Link>
						</Section>

						<Hr style={gmStyles.hr} />

						<Text style={gmStyles.footerText}>
							Besoin d&apos;aide ? Contactez-moi à l&apos;adresse
							suivante :{" "}
							<Link
								href="mailto:mattbuchs25@gmail.com"
								style={gmStyles.link}
							>
								mattbuchs25@gmail.com
							</Link>
						</Text>
					</Section>

					{/* Footer */}
					<Section style={gmStyles.footer}>
						<Text style={gmStyles.footerText}>
							© {new Date().getFullYear()} Matt Buchs - GameMaster
							OS
							<br />
							<Link
								href="https://matt-buchs.me"
								style={gmStyles.link}
							>
								matt-buchs.me
							</Link>
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}
