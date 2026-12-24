import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDatabase } from "./db";
import { user } from "./db/auth-schema.mts";
import { profile, sourceDocument } from "./db/profile-schema.mts";
import type { Profile } from "./profile-fields";

const profileFields = { name: profile.name, summary: profile.summary };
const documentFields = {
  id: sourceDocument.id,
  title: sourceDocument.title,
  filename: sourceDocument.filename,
};

function ownedDocument(ownerId: string, id: string) {
  return and(eq(sourceDocument.ownerId, ownerId), eq(sourceDocument.id, id));
}

export async function readProfile(ownerId: string) {
  const [record] = await getDatabase()
    .select(profileFields)
    .from(profile)
    .where(eq(profile.ownerId, ownerId));
  return record;
}

export async function saveProfile(ownerId: string, { name, summary }: Profile) {
  const fields = { name, summary };
  const [record] = await getDatabase()
    .insert(profile)
    .values({ ownerId, ...fields })
    .onConflictDoUpdate({ target: profile.ownerId, set: fields })
    .returning(profileFields);
  return record;
}

export async function deleteProfile(ownerId: string) {
  const [record] = await getDatabase()
    .delete(profile)
    .where(eq(profile.ownerId, ownerId))
    .returning({ ownerId: profile.ownerId });
  return record;
}

export function listDocuments(ownerId: string, filename?: string) {
  return getDatabase()
    .select(documentFields)
    .from(sourceDocument)
    .where(
      and(
        eq(sourceDocument.ownerId, ownerId),
        filename === undefined
          ? undefined
          : eq(sourceDocument.filename, filename),
      ),
    )
    .orderBy(desc(sourceDocument.createdAt), desc(sourceDocument.id));
}

export async function addDocument(
  ownerId: string,
  filename: string,
  content: Buffer,
) {
  return getDatabase().transaction(async (tx) => {
    const [parent] = await tx
      .select({ ownerId: profile.ownerId })
      .from(profile)
      .where(eq(profile.ownerId, ownerId))
      .for("key share");
    if (!parent) {
      // First upload creates the owner's profile without replacing concurrent edits.
      const [account] = await tx
        .select({ name: user.name })
        .from(user)
        .where(eq(user.id, ownerId));
      if (!account) return undefined;
      await tx
        .insert(profile)
        .values({ ownerId, name: account.name, summary: "" })
        .onConflictDoNothing({ target: profile.ownerId });
    }

    const [record] = await tx
      .insert(sourceDocument)
      .values({ ownerId, filename, title: filename, content })
      .returning(documentFields);
    return record;
  });
}

export async function readDocument(ownerId: string, id: string) {
  const [record] = await getDatabase()
    .select(documentFields)
    .from(sourceDocument)
    .where(ownedDocument(ownerId, id));
  return record;
}

export async function renameDocument(
  ownerId: string,
  id: string,
  title: string,
) {
  const [record] = await getDatabase()
    .update(sourceDocument)
    .set({ title })
    .where(ownedDocument(ownerId, id))
    .returning(documentFields);
  return record;
}

export async function deleteDocument(ownerId: string, id: string) {
  const [record] = await getDatabase()
    .delete(sourceDocument)
    .where(ownedDocument(ownerId, id))
    .returning({ id: sourceDocument.id });
  return record;
}

export async function downloadDocument(ownerId: string, id: string) {
  const [record] = await getDatabase()
    .select({
      filename: sourceDocument.filename,
      content: sourceDocument.content,
    })
    .from(sourceDocument)
    .where(ownedDocument(ownerId, id));
  return record;
}

export async function updateDocumentContent(
  ownerId: string,
  id: string,
  previous: Buffer,
  content: Buffer,
) {
  // Check the bytes in the same statement that writes them, even across tabs.
  const [saved] = await getDatabase()
    .update(sourceDocument)
    .set({ content })
    .where(
      and(ownedDocument(ownerId, id), eq(sourceDocument.content, previous)),
    )
    .returning({ id: sourceDocument.id });
  return saved;
}
