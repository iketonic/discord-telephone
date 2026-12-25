import { AutocompleteInteraction, ChatInputCommandInteraction } from "discord.js";
import { SlashCommandOptionsOnlyBuilder, SlashCommandBuilder } from "@discordjs/builders";
import { Client } from "..";

export interface Command {
    data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;
    devOnly: boolean;
    execute: (client: Client, interaction: ChatInputCommandInteraction) => Promise<unknown>;
    autocomplete?: (client: Client, interaction: AutocompleteInteraction) => Promise<unknown>;
}

export interface Modal {
    
}