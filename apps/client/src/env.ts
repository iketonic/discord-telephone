import { z } from "zod";

const zod = z.object({
    NODE_ENV: z.enum(["production", "staging", "development"]),
    CLIENT_TOKEN: z.string()
}).safeParse(process.env)

if (!zod.success) {
    zod.error.issues.forEach(issue => {
        console.error(`Missing/invalid ENV variable: ${issue.path}`)
    })
    process.exit(1)
};