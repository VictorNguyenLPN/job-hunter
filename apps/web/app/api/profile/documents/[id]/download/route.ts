import {
  documentVersion,
  isDocumentId,
  profileAttachment,
  profileNotFound,
  withProfileSession,
} from "@/lib/profile-api";
import { downloadDocument } from "@/lib/profile-data";

export const GET = withProfileSession(
  async (
    ownerId,
    _request,
    { params }: RouteContext<"/api/profile/documents/[id]/download">,
  ) => {
    const { id } = await params;
    if (!isDocumentId(id)) return profileNotFound();
    const document = await downloadDocument(ownerId, id);
    if (!document) return profileNotFound();
    const response = profileAttachment(
      new Uint8Array(document.content),
      document.filename,
      "application/octet-stream",
    );
    response.headers.set("ETag", documentVersion(document.content));
    return response;
  },
);
