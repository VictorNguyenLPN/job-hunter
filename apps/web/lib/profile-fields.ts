export type Profile = { name: string; summary: string };
export type SourceDocument = { id: string; title: string; filename: string };

export const profileNameLimit = 120;
export const profileSummaryLimit = 5000;
export const documentTitleLimit = 200;
export const documentLimitMiB = 5;
export const documentLimitBytes = documentLimitMiB * 1024 * 1024;

export const documentAccept = ".pdf,.txt,.md";
export const documentFormats = "PDF, TXT UTF-8 và Markdown";

export function documentFormat(filename: string) {
  const extension = filename.slice(filename.lastIndexOf(".") + 1).toLowerCase();
  return extension === "markdown" ? "md" : extension;
}

export function isSourceFilename(filename: string) {
  return (
    filename.length <= documentTitleLimit &&
    /^[^/\\\p{Cc}\p{Cs}]+\.(pdf|txt|md)$/iu.test(filename)
  );
}
