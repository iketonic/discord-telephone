import logger from "@/logger";
import { Command } from "../types/interactions";
import { SlashCommandBuilder, EmbedBuilder, MessageFlags, PermissionFlagsBits } from 'discord.js';

const reload: Command = {
    data: new SlashCommandBuilder()
        .setName('reload')
        .setDescription("Reloads specified command.")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption(option => 
            option.setName("command")
            .setDescription("The name of the command.")
            .setAutocomplete(true)
            .setRequired(true)
        ),
    devOnly: true,
    async autocomplete(client, interaction) {
        const focusedValue = interaction.options.getFocused();
        const choices = await client.commands.map((command, name) => name);
        const filtered = choices.filter((choice) => choice.startsWith(focusedValue));
        await interaction.respond(filtered.map((choice) => ({ name: choice, value: choice })));
    },
    async execute(client, interaction) {
        await interaction.deferReply({ flags: MessageFlags.Ephemeral });
        const commandName = interaction.options.getString("command") as string

        const com = client.commands.get(commandName);
        if (com == null) return interaction.editReply({ content: `The command \`${commandName}\` does not exist.` });

        try {
            const commandCache = require.resolve(`./${commandName}.ts`);

            delete require.cache[commandCache];

            const command: Command = await import(`./${commandName}.ts`);
            client.commands.set(commandName, command);
        } catch (e) {
            console.error(e)
            return interaction.editReply({ content: "There was an error reloading the commands." });
        }

        return interaction.editReply({ content: `Successfully reloaded the ${commandName} command.` });
    },
}

export default reload