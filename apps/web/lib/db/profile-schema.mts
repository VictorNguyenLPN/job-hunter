import {
  customType,
  index,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema.mts";

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

export const profile = pgTable("profile", {
  ownerId: text("owner_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  summary: text("summary").notNull(),
});

export const sourceDocument = pgTable(
  "source_document",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: text("owner_id")
      .notNull()
      .references(() => profile.ownerId, { onDelete: "cascade" }),
    filename: text("filename").notNull(),
    title: text("title").notNull(),
    content: bytea("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("source_document_owner_created_idx").on(
      table.ownerId,
      table.createdAt,
    ),
  ],
);
