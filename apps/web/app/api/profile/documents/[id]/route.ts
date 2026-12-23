import {
  documentTitleInput,
  isDocumentId,
  profileJson,
  profileNotFound,
  readProfileJson,
  withProfileSession,
} from "@/lib/profile-api";
import {
  deleteDocument,
  readDocument,
  renameDocument,
} from "@/lib/profile-data";

type Context = RouteContext<"/api/profile/documents/[id]">;

export const GET = withProfileSession(
  async (ownerId, _request, { params }: Context) => {
    const { id } = await params;
    if (!isDocumentId(id)) return profileNotFound();
    const document = await readDocument(ownerId, id);
    return document ? profileJson(document) : profileNotFound();
  },
);

export const PATCH = withProfileSession(
  async (ownerId, request, { params }: Context) => {
    const { id } = await params;
    if (!isDocumentId(id)) return profileNotFound();
    const { title } = await readProfileJson(request, documentTitleInput);
    const document = await renameDocument(ownerId, id, title);
    return document ? profileJson(document) : profileNotFound();
  },
);

export const DELETE = withProfileSession(
  async (ownerId, _request, { params }: Context) => {
    const { id } = await params;
    if (!isDocumentId(id)) return profileNotFound();
    const deleted = await deleteDocument(ownerId, id);
    return deleted ? profileJson({ deleted: true }) : profileNotFound();
  },
);
