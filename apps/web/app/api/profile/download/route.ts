import {
  profileAttachment,
  profileNotFound,
  withProfileSession,
} from "@/lib/profile-api";
import { readProfile } from "@/lib/profile-data";

export const GET = withProfileSession(async (ownerId) => {
  const profile = await readProfile(ownerId);
  if (!profile) return profileNotFound();
  return profileAttachment(
    `${JSON.stringify(profile, null, 2)}\n`,
    "ho-so.json",
    "application/json; charset=utf-8",
  );
});
