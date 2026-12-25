import "./env";

import { Client as DiscordClient, Events } from "discord.js";
import { Command } from "./types/interactions";
import { AsyncMap } from "./core/map";
import register from "./register";
import { autocomplete, commands } from "./listeners";

export class Client extends DiscordClient {
    public commands = new AsyncMap<string, Command>()
    private clientToken = process.env.CLIENT_TOKEN!;
    public clientID = Buffer.from(this.clientToken.split(".")[0], "base64").toString("utf-8");

    constructor() {
        super({
            intents: ["Guilds"]
        })

        this.init()
    }

    private async init() {
        await register(this);
        this.listen();
        await this.login(process.env.CLIENT_TOKEN);
    }

    private listen() {
        this.on(Events.InteractionCreate, async interaction => {
            if (interaction.isChatInputCommand()) return await commands(this, interaction);
            if (interaction.isAutocomplete()) return await autocomplete(this, interaction);
        })
    }
}

new Client();