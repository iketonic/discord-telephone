import { AutocompleteInteraction, ChatInputCommandInteraction, MessageFlags } from "discord.js";
import { Client } from ".";
import logger from "./logger";

export async function commands(client: Client, interaction: ChatInputCommandInteraction) {
    const command = client.commands.get(interaction.commandName);

    if (!command) {
        logger.error(`(ID: ${interaction.user.id}) tried to run an unknown command. (${interaction.commandName})`)
        return await interaction.reply({
            content: "There was an error with your command. Try again later.",
            flags: MessageFlags.Ephemeral
        });
    }

    try {
        await command.execute(client, interaction);
    } catch (e) {
        logger.error(e);
        if (interaction.replied || interaction.deferred) {
            return await interaction.followUp({
                content: "There was an error with your command. Try again later.",
                flags: MessageFlags.Ephemeral
            })
        } else {
            return await interaction.reply({
                content: "There was an error with your command. Try again later.",
                flags: MessageFlags.Ephemeral
            })
        }
    }
}

export async function autocomplete(client: Client, interaction: AutocompleteInteraction) {
    const command = client.commands.get(interaction.commandName)

    if (!command) return;

    try {
        await command.autocomplete!(client, interaction)
    } catch (e) {
        console.error(e)
    }
}