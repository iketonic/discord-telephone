type env = string | undefined;

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            /**
             * Node Environment. Either `development`, `staging`, or `production`.
             */
            NODE_ENV: "development" | "staging" | "production"
        }
    }
}

export {};