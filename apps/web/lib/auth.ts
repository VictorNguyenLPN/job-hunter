import "server-only";
import { getSessionCookie } from "better-auth/cookies";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createAuth } from "./auth-options.mts";
import { getDatabasePool } from "./db";

export type AccountUser = { id: string; name: string; email: string };

let auth: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  auth ??= createAuth(getDatabasePool());
  return auth;
}

export const getSession = cache(async () => {
  const requestHeaders = await headers();
  if (!getSessionCookie(requestHeaders)) return null;
  return getAuth().api.getSession({ headers: requestHeaders });
});

export async function requireUser(): Promise<AccountUser> {
  const session = await getSession();
  if (!session) redirect("/sign-in");

  const { id, name, email } = session.user;
  return { id, name, email };
}
