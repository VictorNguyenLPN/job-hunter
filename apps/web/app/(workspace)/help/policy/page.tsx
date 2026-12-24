import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Chính sách bản mẫu" };

export default async function HelpPolicyPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Chính sách bản mẫu"
        description="Cách Job Hunter lưu dữ liệu trong bản mẫu."
      />
      <div className="divide-border border-border divide-y border-y">
        <section aria-labelledby="demo-data-heading" className="space-y-2 py-4">
          <h2 id="demo-data-heading" className="text-lg font-semibold">
            Tài khoản và hồ sơ
          </h2>
          <p className="text-muted-foreground text-sm">
            Tài khoản, hồ sơ và tài liệu nguồn được lưu trên máy chủ. Qua ứng
            dụng, chỉ chủ tài khoản có thể truy cập hồ sơ và tài liệu của mình.
            Khi bạn xóa hồ sơ, các tài liệu nguồn đi kèm cũng bị xóa.
          </p>
          <p className="text-muted-foreground text-sm">
            Việc làm, thông tin hồ sơ mẫu, CV và lịch sử ứng tuyển chỉ tồn tại
            trong phiên này. Tải lại trang sẽ đặt lại dữ liệu mẫu. Việc gửi và
            nhận phản hồi đều được mô phỏng.
          </p>
        </section>
        <section
          aria-labelledby="local-settings-heading"
          className="space-y-2 py-4"
        >
          <h2 id="local-settings-heading" className="text-lg font-semibold">
            Tùy chọn trên thiết bị
          </h2>
          <p className="text-muted-foreground text-sm">
            Giao diện và cấu hình agent được lưu trong trình duyệt. Bạn có thể
            xóa chúng bằng cách xóa dữ liệu trang web.
          </p>
        </section>
        <section
          aria-labelledby="contact-email-heading"
          className="space-y-2 py-4"
        >
          <h2 id="contact-email-heading" className="text-lg font-semibold">
            Email liên hệ
          </h2>
          <p className="text-muted-foreground text-sm">
            Nội dung liên hệ được đưa vào bản nháp trong ứng dụng email. Bạn
            quyết định khi nào gửi thư.
          </p>
        </section>
      </div>
    </div>
  );
}
