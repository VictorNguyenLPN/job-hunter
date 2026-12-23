import {
  profileJson,
  readSourceFile,
  withProfileSession,
} from "@/lib/profile-api";
import { addDocument, listDocuments } from "@/lib/profile-data";

export const GET = withProfileSession(async (ownerId) =>
  profileJson(await listDocuments(ownerId)),
);

export const POST = withProfileSession(async (ownerId, request) => {
  const { filename, content } = await readSourceFile(request);
  const document = await addDocument(ownerId, filename, content);
  return document
    ? profileJson(document, 201)
    : profileJson({ error: "Lưu hồ sơ trước khi tải tài liệu lên." }, 409);
});
