export type Profile = { name: string; summary: string };
export type SourceDocument = { id: string; title: string; filename: string };

export const profileNameLimit = 120;
export const profileSummaryLimit = 5000;
export const documentTitleLimit = 200;
export const documentLimitMiB = 5;
export const documentLimitBytes = documentLimitMiB * 1024 * 1024;
