import "dotenv/config";
import logger from "#logger";
import { envSchema, type EnvSchema } from "#schemas/env";

class EnvValidator {
  private readonly _env: EnvSchema;

  constructor() {
    const parsed = envSchema.safeParse(process.env);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        logger.error(issue.message);
      }
      process.exit(1);
    }

    this._env = parsed.data;
  }

  get env() {
    return this._env;
  }
}

export default new EnvValidator().env;
