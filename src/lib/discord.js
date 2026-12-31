const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

/**
 * Envoie une notification Discord lors d'un achat ou d'un renouvellement
 */
export async function sendDiscordNotification({
	title = "🎉 Nouvelle vente GameMaster OS !",
	plan,
	price,
	originalPrice,
	discount,
	promoCode,
}) {
	if (!DISCORD_WEBHOOK_URL) {
		console.warn("Discord webhook URL non configurée");
		return;
	}

	const planEmoji = plan === "PRO" ? "👑" : "🏢";
	const planLabel = plan === "PRO" ? "Pro" : "Business";

	// Construire les champs de l'embed
	const fields = [
		{
			name: `${planEmoji} Plan`,
			value: planLabel,
			inline: true,
		},
		{
			name: "💰 Prix payé",
			value: `${price.toFixed(2)}€`,
			inline: true,
		},
	];

	// Ajouter les infos de réduction si présentes
	if (discount && discount > 0) {
		fields.push({
			name: "🏷️ Code promo",
			value: promoCode || "N/A",
			inline: true,
		});
		fields.push({
			name: "💸 Réduction",
			value: `-${discount.toFixed(2)}€ (prix initial: ${originalPrice.toFixed(2)}€)`,
			inline: false,
		});
	}

	const embed = {
		title,
		color: 0xf59e0b, // Amber color
		fields,
		thumbnail: {
			url: "https://matt-buchs.me/img/logo_gamemaster-os_white.png",
		},
		footer: {
			text: "GameMaster OS • matt-buchs.me",
		},
		timestamp: new Date().toISOString(),
	};

	await fetch(DISCORD_WEBHOOK_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			username: "GameMaster OS",
			avatar_url:
				"https://matt-buchs.me/img/logo_gamemaster-os_white.png",
			embeds: [embed],
		}),
	});
}
