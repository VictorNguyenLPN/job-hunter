import { APIError } from "better-auth/api";
import sharp from "sharp";
import { avatarLimitBytes, avatarTypes } from "./auth-fields.mts";

export async function normalizeAvatar(image: unknown) {
  if (image === null) return null;
  const invalid = new APIError("BAD_REQUEST", {
    code: "INVALID_AVATAR",
    message: "Invalid account avatar.",
  });
  if (
    typeof image !== "string" ||
    image.length > 4 * Math.ceil(avatarLimitBytes / 3) + 32
  ) {
    throw invalid;
  }
  const comma = image.indexOf(",");
  const header = image.slice(0, comma);
  const encoded = image.slice(comma + 1);
  const type = avatarTypes.find((type) => header === `data:${type};base64`);
  if (!type || !encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded))
    throw invalid;
  const bytes = Buffer.from(encoded, "base64");
  if (bytes.length > avatarLimitBytes) throw invalid;

  // Decode and re-encode a single square image without the original metadata.
  try {
    const source = sharp(bytes, {
      limitInputPixels: 16_000_000,
      failOn: "error",
    });
    const { format } = await source.metadata();
    if (type !== `image/${format}`) throw invalid;
    const avatar = await source.rotate().resize(256, 256).webp().toBuffer();
    return `data:image/webp;base64,${avatar.toString("base64")}`;
  } catch {
    throw invalid;
  }
}
