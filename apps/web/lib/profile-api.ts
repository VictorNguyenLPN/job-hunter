import "server-only";
import { createHash } from "node:crypto";
import { readOoxmlPackage } from "@docx-editor.dev/core/store";
import { z, type ZodType } from "zod";
import { getSession } from "./auth";
import {
  documentLimitBytes,
  documentFormat,
  documentFormats,
  documentTitleLimit,
  isSourceFilename,
  profileNameLimit,
  profileSummaryLimit,
} from "./profile-fields";

const privateHeaders = { "Cache-Control": "private, no-store" };

class ProfileRequestError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const isDatabaseText = (value: string) =>
  value.isWellFormed() && !value.includes("\0");

export const profileInput = z.strictObject({
  name: z.string().trim().min(1).max(profileNameLimit).refine(isDatabaseText),
  summary: z.string().trim().max(profileSummaryLimit).refine(isDatabaseText),
});
export const documentTitleInput = z.strictObject({
  title: z
    .string()
    .trim()
    .min(1)
    .max(documentTitleLimit)
    .refine(isDatabaseText),
});

export function profileJson(data: unknown, status = 200) {
  return Response.json(data, { status, headers: privateHeaders });
}

export function profileNotFound() {
  return profileJson({ error: "Không tìm thấy dữ liệu." }, 404);
}

export function profileAttachment(
  body: BodyInit,
  filename: string,
  contentType: string,
) {
  const encodedName = encodeURIComponent(filename).replace(
    /[!'()*]/g,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  const extension =
    /\.(?:pdf|png|docx|txt|md|markdown|json)$/i.exec(filename)?.[0] ?? "";
  return new Response(body, {
    headers: {
      ...privateHeaders,
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="download${extension}"; filename*=UTF-8''${encodedName}`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function withProfileSession<Args extends unknown[]>(
  handle: (
    ownerId: string,
    request: Request,
    ...args: Args
  ) => Promise<Response>,
) {
  return async (request: Request, ...args: Args) => {
    try {
      const session = await getSession();
      if (!session) return profileJson({ error: "Vui lòng đăng nhập." }, 401);

      if (request.method !== "GET" && request.method !== "HEAD") {
        const origin = new URL(
          process.env.APP_ORIGIN ?? "http://localhost:3000",
        ).origin;
        if (request.headers.get("origin") !== origin) {
          return profileJson({ error: "Yêu cầu bị từ chối." }, 403);
        }
      }

      return await handle(session.user.id, request, ...args);
    } catch (error) {
      if (error instanceof ProfileRequestError) {
        return profileJson({ error: error.message }, error.status);
      }
      // Database errors can include private values from the failed query.
      console.error("Profile request failed", request.method);
      return profileJson(
        { error: "Không thể xử lý yêu cầu. Vui lòng thử lại." },
        500,
      );
    }
  };
}

function boundedBody(request: Request, maxBytes: number) {
  let size = 0;
  const body = request.body?.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        size += chunk.byteLength;
        if (size > maxBytes)
          throw new ProfileRequestError(
            413,
            "Dữ liệu vượt quá dung lượng cho phép.",
          );
        controller.enqueue(chunk);
      },
    }),
  );
  const contentType = request.headers.get("content-type") ?? "";
  return new Response(body, { headers: { "Content-Type": contentType } });
}

export async function readProfileJson<T>(request: Request, schema: ZodType<T>) {
  let body: unknown;
  try {
    body = await boundedBody(request, 64 * 1024).json();
  } catch (error) {
    if (error instanceof ProfileRequestError) throw error;
    throw new ProfileRequestError(400, "Dữ liệu gửi lên không hợp lệ.");
  }

  const result = schema.safeParse(body);
  if (!result.success)
    throw new ProfileRequestError(400, "Kiểm tra lại thông tin đã nhập.");
  return result.data;
}

export function isDocumentId(id: string) {
  return z.uuid().safeParse(id).success;
}

export function documentVersion(content: Buffer) {
  return '"' + createHash("sha256").update(content).digest("base64url") + '"';
}

function validateContent(filename: string, content: Buffer) {
  const format = documentFormat(filename);
  if (format === "pdf") {
    if (!content.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
      throw new ProfileRequestError(415, "Tệp PDF không hợp lệ.");
    }
    return;
  }
  if (format === "png") {
    const header = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
    if (content.length < 33 || !content.subarray(0, 16).equals(header)) {
      throw new ProfileRequestError(415, "Tệp PNG không hợp lệ.");
    }
    const width = content.readUInt32BE(16);
    const height = content.readUInt32BE(20);
    if (!width || !height || width * height > 32_000_000) {
      throw new ProfileRequestError(415, "Kích thước ảnh PNG không hợp lệ.");
    }
    return;
  }
  if (format === "docx") {
    const result = readOoxmlPackage(content, {
      zip: { maxEntries: 512, maxTotalBytes: 24 * 1024 * 1024 },
      xml: { maxBytes: documentLimitBytes, maxElements: 100_000 },
    });
    const main =
      result.ok && result.package.parts.get(result.package.mainDocumentPart);
    if (
      !main ||
      main.contentType !==
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
    ) {
      throw new ProfileRequestError(
        415,
        "Tệp Word (.docx) không hợp lệ hoặc quá phức tạp.",
      );
    }
    return;
  }
  try {
    const value = new TextDecoder("utf-8", { fatal: true }).decode(content);
    if (value.includes("\0")) throw new Error("Binary content");
  } catch {
    throw new ProfileRequestError(
      415,
      "Tệp TXT hoặc Markdown phải dùng văn bản UTF-8.",
    );
  }
}

export async function readDocumentEdit(request: Request, filename: string) {
  if (request.headers.get("content-type") !== "application/octet-stream") {
    throw new ProfileRequestError(415, "Định dạng dữ liệu không hợp lệ.");
  }
  const content = Buffer.from(
    await boundedBody(request, documentLimitBytes).arrayBuffer(),
  );
  validateContent(filename, content);
  return content;
}

export async function readSourceFile(request: Request) {
  let form: FormData;
  try {
    form = await boundedBody(
      request,
      documentLimitBytes + 16 * 1024,
    ).formData();
  } catch (error) {
    if (error instanceof ProfileRequestError) throw error;
    throw new ProfileRequestError(400, "Không đọc được tệp tải lên.");
  }

  const file = form.get("file");
  if (
    [...form.keys()].length !== 1 ||
    !(file instanceof File) ||
    file.size === 0
  ) {
    throw new ProfileRequestError(400, "Chọn một tệp có nội dung.");
  }
  if (file.size > documentLimitBytes) {
    throw new ProfileRequestError(413, "Tệp vượt quá dung lượng cho phép.");
  }
  const filename = file.name;
  if (!isSourceFilename(filename)) {
    throw new ProfileRequestError(
      415,
      `Chọn tệp có tên hợp lệ. Hỗ trợ ${documentFormats}.`,
    );
  }

  const content = Buffer.from(await file.arrayBuffer());
  validateContent(filename, content);
  return { filename, content };
}
