import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Hướng dẫn sử dụng" };

const steps = [
  {
    href: "/profile",
    label: "Mở hồ sơ",
    title: "Quản lý hồ sơ",
    description:
      "Lưu hồ sơ rồi tải tài liệu nguồn lên. Bạn có thể tải xuống, đổi tên hoặc xóa từng tệp.",
  },
  {
    href: "/jobs",
    label: "Mở việc làm",
    title: "Tìm việc phù hợp",
    description:
      "Lọc việc làm mẫu theo vị trí và địa điểm hoặc thử dán mô tả công việc.",
  },
  {
    href: "/cv",
    label: "Mở CV",
    title: "Kiểm tra và duyệt CV",
    description:
      "Kiểm tra nội dung cùng nơi ứng tuyển. Duyệt CV mẫu để thử các tùy chọn xuất tệp.",
  },
];

export default async function HelpGuidePage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Hướng dẫn sử dụng"
        description="Thử quy trình từ hồ sơ đến duyệt CV trong Job Hunter."
      />
      <ol className="divide-border border-border list-decimal divide-y border-y pl-6">
        {steps.map(({ href, label, title, description }) => (
          <li key={href} className="space-y-1 py-4 pl-2">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-muted-foreground text-sm">{description}</p>
            <Link
              href={href}
              className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline underline-offset-4"
            >
              {label}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
