import {
  documentVersion,
  isDocumentId,
  profileJson,
  profileNotFound,
  readDocumentEdit,
  withProfileSession,
} from "@/lib/profile-api";
import { downloadDocument, updateDocumentContent } from "@/lib/profile-data";
import { documentFormat } from "@/lib/profile-fields";

export const PUT = withProfileSession(
  async (
    ownerId,
    request,
    { params }: RouteContext<"/api/profile/documents/[id]/content">,
  ) => {
    const { id } = await params;
    if (!isDocumentId(id)) return profileNotFound();
    const document = await downloadDocument(ownerId, id);
    if (!document) return profileNotFound();
    if (!["md", "txt", "docx"].includes(documentFormat(document.filename))) {
      return profileJson(
        { error: "Tài liệu này chỉ có thể xem và tải xuống." },
        405,
      );
    }

    const conflict = () =>
      profileJson(
        {
          error:
            "Tài liệu đã thay đổi ở nơi khác. Hãy sao chép phần đã sửa trước khi tải lại trang.",
        },
        412,
      );
    if (request.headers.get("if-match") !== documentVersion(document.content))
      return conflict();
    const content = await readDocumentEdit(request, document.filename);
    if (!(await updateDocumentContent(ownerId, id, document.content, content)))
      return conflict();
    return profileJson({ version: documentVersion(content) });
  },
);
