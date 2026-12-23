import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { createDatabasePool } from "./pool.mts";

let pool: Pool | undefined;
let database: NodePgDatabase | undefined;

export function getDatabasePool() {
  pool ??= createDatabasePool();
  return pool;
}

export function getDatabase() {
  database ??= drizzle(getDatabasePool());
  return database;
}
