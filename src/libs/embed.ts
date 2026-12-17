import type { APIEmbed } from "discord.js";

const iconUrls = {
	check: "https://cdn.discordapp.com/emojis/1583156202626617597.png",
	report: "https://cdn.discordapp.com/emojis/1583156200311365702.png",
	error: "https://cdn.discordapp.com/emojis/1583156198319071315.png"
};

export const successEmbed = (title: string, description?: string) => {
	const embed: APIEmbed = { color: 0xedf8aa, author: { name: title, icon_url: iconUrls.check } };
	if (description !== undefined) {
		embed.description = description;
	}

	return embed;
};

export const errorEmbed = (title: string, description?: string, icon: "report" | "error" = "report") => {
	const embed: APIEmbed = { color: 0xf44458, author: { name: title, icon_url: iconUrls[icon] } };
	if (description !== undefined) {
		embed.description = description;
	}

	return embed;
};
