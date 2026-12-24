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
      "Lọc việc làm, nhập nhiều liên kết hoặc thêm mô tả. Mỗi việc làm có một đơn riêng trong Tổng quan.",
  },
  {
    href: "/cv",
    label: "Mở CV",
    title: "Kiểm tra và duyệt CV",
    description:
      "Kiểm tra bằng chứng, lời nhắn và nơi nhận. Duyệt hồ sơ để tải CV và thử quy trình nộp.",
  },
  {
    href: "/",
    label: "Mở tổng quan",
    title: "Theo dõi đơn ứng tuyển",
    description:
      "Chọn nhiều đơn để duyệt cùng lúc. Mở từng đơn để xem lịch sử và kiểm tra phản hồi.",
  },
  {
    href: "/settings/automation",
    label: "Mở cài đặt",
    title: "Quản lý quyền",
    description:
      "Chọn tiêu chí tìm việc, tạm dừng tìm kiếm hoặc thay đổi quyền gửi và theo dõi.",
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
