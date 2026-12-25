import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { normalizeAvatar } from "./account-avatar.mts";
import {
  accountNameLimit,
  accountPasswordMaxLength,
  accountPasswordMinLength,
} from "./auth-fields.mts";
import * as schema from "./db/auth-schema.mts";

function normalizeAccountName(value: unknown) {
  const name = typeof value === "string" ? value.trim() : "";
  if (
    !name ||
    name.length > accountNameLimit ||
    !name.isWellFormed() ||
    name.includes("\0")
  ) {
    throw new APIError("BAD_REQUEST", {
      code: "INVALID_NAME",
      message: "Invalid account name.",
    });
  }
  return name;
}

export function createAuth(pool: Pool) {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be at least 32 characters.");
  }

  const auth = betterAuth({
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
    user: {
      // Registration currently uses unverified email addresses as login IDs.
      changeEmail: { enabled: true, updateEmailWithoutVerification: true },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx): Promise<void> => {
        if (ctx.path !== "/change-email") return;
        const password = ctx.body?.currentPassword;
        if (
          typeof password !== "string" ||
          !password ||
          password.length > accountPasswordMaxLength
        ) {
          throw new APIError("BAD_REQUEST", {
            code: "INVALID_PASSWORD",
            message: "Current password required.",
          });
        }
        await auth.api.verifyPassword({
          headers: ctx.headers,
          body: { password },
        });
      }),
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => ({
            data: {
              ...user,
              name: normalizeAccountName(user.name),
              image: null,
            },
          }),
        },
        update: {
          before: async (user) => {
            const data = { ...user };
            if (user.name !== undefined)
              data.name = normalizeAccountName(user.name);
            if (user.image !== undefined)
              data.image = await normalizeAvatar(user.image);
            return { data };
          },
        },
      },
    },
    session: {
      cookieCache: { enabled: false },
      disableSessionRefresh: true,
    },
  });
  return auth;
}
