import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import {
  accountNameLimit,
  accountPasswordMaxLength,
  accountPasswordMinLength,
} from "./auth-fields.mts";
import * as schema from "./db/auth-schema.mts";

export function createAuth(pool: Pool) {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be at least 32 characters.");
  }

  return betterAuth({
    appName: "Job Hunter",
    baseURL: process.env.APP_ORIGIN ?? "http://localhost:3000",
    secret,
    database: drizzleAdapter(drizzle(pool), {
      provider: "pg",
      schema,
      transaction: true,
    }),
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      minPasswordLength: accountPasswordMinLength,
      maxPasswordLength: accountPasswordMaxLength,
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const name = user.name.trim();
            if (
              !name ||
              name.length > accountNameLimit ||
              !name.isWellFormed() ||
              name.includes("\0")
            ) {
              throw new APIError("BAD_REQUEST", {
                message: "Invalid account name.",
              });
            }
            return { data: { ...user, name } };
          },
        },
      },
    },
    session: {
      cookieCache: { enabled: false },
      disableSessionRefresh: true,
    },
  });
}
