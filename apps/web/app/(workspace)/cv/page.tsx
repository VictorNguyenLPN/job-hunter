import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { CvReview } from "./cv-review";

export const metadata: Metadata = { title: "Duyệt CV" };

export default async function CvPage({
  searchParams,
}: {
  searchParams: Promise<{ job?: string }>;
}) {
  await requireUser();
  const { job } = await searchParams;
  return <CvReview key={job} jobId={job} />;
}
