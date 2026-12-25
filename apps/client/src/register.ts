import { REST, Routes, SlashCommandBooleanOption } from "discord.js";
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { Client } from "./";
import { Command } from "./types/interactions";
import logger from "./logger";

export default async function register(client: Client) { // Register slash commands
    logger.info("Registering Commands...");

    // Find commands
    const commandPath = path.join(__dirname, "commands");

    const commands = fs.readdirSync(`${commandPath}`).filter(file => file.endsWith('.ts') || file.endsWith('.js'));

    // Adding commands to a Map array
    for (const file of commands) {
        const imported = await import(path.join(`${commandPath}/${file}`));
        const command: Command = imported.default ?? imported;

        if (!command) continue;

        if (command.devOnly && process.env.NODE_ENV !== "development") continue;
        client.commands.set(command.data.name, command);
    }

    // Register the commands to the Discord API
    logger.info(`Started refreshing ${client.commands.size} application (/) commands`); // Blue
    
    const rest = new REST().setToken(process.env.CLIENT_TOKEN!);

    await rest.put( // Actually uploading the interaction commands to Discord's API
        Routes.applicationCommands(client.clientID),
        { body: await client.commands.map((values) => values.data) }
    ).catch(e => {
        logger.error("There was an error registering the commands.");

        console.error(e);
        process.exit(1);
    })

    logger.info(`Successfully reloaded application (/) commands.`);
}