import { z } from "zod";

export const envSchema = z.object({
  SERVER_URL: z.string({ error: () => "Missing environment variable: SERVER_URL" }),
});

export type EnvSchema = z.infer<typeof envSchema>;
