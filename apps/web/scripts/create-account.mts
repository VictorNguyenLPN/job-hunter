import { readFileSync } from "node:fs";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { createAuth } from "../lib/auth-options.mts";
import { user } from "../lib/db/auth-schema.mts";
import { createDatabasePool } from "../lib/db/pool.mts";

const [email, name] = process.argv.slice(2);
if (!email || !name || process.stdin.isTTY) {
  console.error(
    "Usage: provide the email and name as arguments and the password via stdin.",
  );
  process.exit(1);
}

const pool = createDatabasePool();
try {
  const auth = createAuth(pool);
  const result = await auth.api.signUpEmail({
    body: { email, name, password: readFileSync(0, "utf8") },
  });

  // Better Auth returns a synthetic user for duplicates when auto sign-in is disabled.
  const [createdUser] = await drizzle(pool)
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, result.user.id));
  if (createdUser) {
    console.log("Account created.");
  } else {
    console.error("An account already exists for this email.");
    process.exitCode = 1;
  }
} catch {
  console.error(
    "Could not create the account. Check the email, password, and database configuration.",
  );
  process.exitCode = 1;
} finally {
  await pool.end();
}
