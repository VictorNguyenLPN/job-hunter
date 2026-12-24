import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";

export default function DocumentNotFound() {
  return (
    <div className="space-y-(--workspace-gap) text-center">
      <PageHeading title="Tài liệu" />
      <p>Không tìm thấy tài liệu trong hồ sơ của bạn.</p>
      <Button asChild variant="outline">
        <Link href="/profile">Về hồ sơ</Link>
      </Button>
    </div>
  );
}
