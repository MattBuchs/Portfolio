import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const PLAN_NAMES = { PRO: "PRO", BUSINESS: "Entreprise" };
const MARGIN = 50;

const COLORS = {
	dark: rgb(0.04, 0.04, 0.04),
	blue: rgb(0.15, 0.39, 0.92),
	gray: rgb(0.36, 0.36, 0.4),
	border: rgb(0.85, 0.85, 0.85),
	head: rgb(0.96, 0.96, 0.96),
};

const euros = (n) => `${n.toFixed(2).replace(".", ",")} €`;
const date = (value) =>
	new Date(value).toLocaleDateString("fr-FR", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "Europe/Paris",
	});

/**
 * Texte affichable par la police standard : un caractère inconnu (alphabet non
 * latin, emoji) ferait échouer toute la facture.
 */
function printable(font, text) {
	const known = new Set(font.getCharacterSet());
	return [...String(text ?? "").normalize("NFC")]
		.map((char) => {
			if (known.has(char.codePointAt(0))) return char;
			if (/\s/.test(char)) return " ";
			const base = char.normalize("NFD")[0];
			return known.has(base.codePointAt(0)) ? base : "?";
		})
		.join("");
}

/** Coupe un texte en lignes qui tiennent dans la largeur donnée. */
function wrap(font, text, size, maxWidth) {
	const fits = (value) => font.widthOfTextAtSize(value, size) <= maxWidth;
	const lines = [];
	let line = "";
	for (let word of text.split(" ")) {
		if (line && !fits(`${line} ${word}`)) {
			lines.push(line);
			line = "";
		}
		while (!fits(word)) {
			let end = word.length - 1;
			while (end > 1 && !fits(word.slice(0, end))) end--;
			lines.push(word.slice(0, end));
			word = word.slice(end);
		}
		line = line ? `${line} ${word}` : word;
	}
	return [...lines, line];
}

/**
 * Facture PDF d'un achat ou d'un renouvellement.
 * @param {object} invoice - ligne de la table Invoice, avec licenseKey
 * @returns {Promise<Buffer>}
 */
export async function generateInvoicePDF(invoice) {
	const pdf = await PDFDocument.create();
	const page = pdf.addPage([595.28, 841.89]); // A4
	const regular = await pdf.embedFont(StandardFonts.Helvetica);
	const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
	const right = page.getWidth() - MARGIN;
	let y = page.getHeight() - MARGIN;

	/** Écrit un texte et renvoie la hauteur occupée. */
	const write = (
		text,
		{ x = MARGIN, at = y, size = 10, font = regular, color = COLORS.gray, width, alignRight } = {},
	) => {
		const lines = String(text)
			.split("\n")
			.flatMap((part) => {
				const clean = printable(font, part);
				return width ? wrap(font, clean, size, width) : [clean];
			});
		lines.forEach((line, i) =>
			page.drawText(line, {
				x: alignRight ? x - font.widthOfTextAtSize(line, size) : x,
				y: at - i * (size + 4),
				size,
				font,
				color,
			}),
		);
		return lines.length * (size + 4);
	};
	const rule = () =>
		page.drawLine({
			start: { x: MARGIN, y },
			end: { x: right, y },
			thickness: 1,
			color: COLORS.border,
		});
	const strong = { font: bold, color: COLORS.dark };

	// En-tête
	write("GAMEMASTER OS", { ...strong, size: 22 });
	write("FACTURE", { ...strong, size: 14, x: right, alignRight: true });
	y -= 20;
	write(`N° ${invoice.number}`, { ...strong, x: right, alignRight: true });
	y -= 15;
	write(`Date d'émission : ${date(invoice.issuedAt)}`, { x: right, alignRight: true });
	y -= 14;
	write(`Date de la vente : ${date(invoice.issuedAt)}`, { x: right, alignRight: true });
	y -= 40;

	// Vendeur et client
	const column = (right - MARGIN) / 2;
	const customerX = MARGIN + column + 10;
	write("VENDEUR", { font: bold, size: 9, color: COLORS.blue });
	write("CLIENT", { font: bold, size: 9, color: COLORS.blue, x: customerX });
	y -= 17;
	const seller = write("Matt Buchs EI", { ...strong, size: 11 });
	const sellerHeight =
		seller +
		write(
			"4 rue de Soutet, 25300 Arçon, France\nSIRET 939 480 224 00012\nmattbuchs25@gmail.com\nhttps://matt-buchs.me",
			{ at: y - seller },
		);
	const customer = write(invoice.company || invoice.customerName || invoice.email, {
		...strong,
		size: 11,
		x: customerX,
		width: column - 10,
	});
	const customerHeight =
		customer +
		write(
			[invoice.company && invoice.customerName, invoice.address, invoice.email]
				.filter(Boolean)
				.join("\n"),
			{ x: customerX, at: y - customer, width: column - 10 },
		);
	y -= Math.max(sellerHeight, customerHeight) + 25;

	// Article
	const quantityX = 365;
	const unitX = 465;
	page.drawRectangle({
		x: MARGIN,
		y: y - 8,
		width: right - MARGIN,
		height: 24,
		color: COLORS.head,
	});
	write("Description", { ...strong, x: MARGIN + 8 });
	write("Qté", { ...strong, x: quantityX, alignRight: true });
	write("Prix unitaire HT", { ...strong, x: unitX, alignRight: true });
	write("Total HT", { ...strong, x: right - 8, alignRight: true });
	y -= 30;

	const plan = PLAN_NAMES[invoice.plan] || invoice.plan;
	const kind = invoice.periodEnd ? "Abonnement annuel" : "Licence définitive";
	const details = [
		invoice.periodEnd &&
			`Période du ${date(invoice.periodStart)} au ${date(invoice.periodEnd)}`,
		invoice.isRenewal && "Renouvellement",
		`Clé : ${invoice.licenseKey}`,
	]
		.filter(Boolean)
		.join("\n");
	const original = euros(invoice.originalAmount);
	write("1", { x: quantityX, alignRight: true, color: COLORS.dark });
	write(original, { x: unitX, alignRight: true, color: COLORS.dark });
	write(original, { x: right - 8, alignRight: true, color: COLORS.dark });
	const title = write(`${kind} GameMaster OS ${plan}`, {
		...strong,
		x: MARGIN + 8,
		width: 270,
	});
	y -= title + write(details, { at: y - title, size: 9, x: MARGIN + 8 }) + 5;
	rule();
	y -= 25;

	// Totaux
	const total = (label, value, options = {}) => {
		write(label, { x: 340, ...options });
		write(value, { x: right - 8, alignRight: true, color: COLORS.dark, ...options });
		y -= 19;
	};
	const discount = invoice.originalAmount - invoice.amount;
	if (discount > 0.004) {
		total(
			`Réduction${invoice.promoCode ? ` (${String(invoice.promoCode).slice(0, 18)})` : ""}`,
			`-${euros(discount)}`,
		);
	}
	total("Total HT", euros(invoice.amount));
	total("TVA", euros(0));
	y -= 4;
	total("Total payé", euros(invoice.amount), { ...strong, size: 13 });
	write("TVA non applicable, art. 293 B du CGI", { x: 340, size: 9 });
	y -= 45;

	// Mentions
	rule();
	y -= 20;
	const notes = [
		`Facture acquittée le ${date(invoice.issuedAt)} par carte bancaire (Stripe).`,
		"Paiement comptant, sans escompte pour paiement anticipé. En cas de retard de paiement : pénalités au taux de trois fois le taux d'intérêt légal et indemnité forfaitaire de 40 € pour frais de recouvrement.",
		"Vente soumise aux conditions générales de vente : https://matt-buchs.me/gamemaster-os/cgv",
	];
	for (const note of notes) y -= write(note, { size: 9, width: right - MARGIN }) + 5;

	return Buffer.from(await pdf.save());
}
