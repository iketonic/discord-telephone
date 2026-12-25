import { Command } from "@/types/interactions";
import { SlashCommandBuilder } from "discord.js";

const ping: Command = {
    data: new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Ping command"),
    devOnly: true,
    async execute(client, interaction) {
        return interaction.reply(`Pong! \`${client.ws.ping}ms\``)
    },
}

export default ping;