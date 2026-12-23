import {
  profileInput,
  profileJson,
  profileNotFound,
  readProfileJson,
  withProfileSession,
} from "@/lib/profile-api";
import { deleteProfile, readProfile, saveProfile } from "@/lib/profile-data";

export const GET = withProfileSession(async (ownerId) => {
  const profile = await readProfile(ownerId);
  return profile ? profileJson(profile) : profileNotFound();
});

export const PUT = withProfileSession(async (ownerId, request) => {
  const fields = await readProfileJson(request, profileInput);
  return profileJson(await saveProfile(ownerId, fields));
});

export const DELETE = withProfileSession(async (ownerId) => {
  const deleted = await deleteProfile(ownerId);
  return deleted ? profileJson({ deleted: true }) : profileNotFound();
});
