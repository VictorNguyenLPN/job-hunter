import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { policySections } from "../content";

export const metadata: Metadata = { title: "Chính sách bản mẫu" };

export default async function HelpPolicyPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading
        title="Chính sách bản mẫu"
        description="Cách Job Hunter lưu dữ liệu trong bản mẫu."
      />
      <div className="workspace-panel workspace-rows">
        {policySections.map(({ id, title, paragraphs }) => (
          <section
            key={id}
            aria-labelledby={id}
            className="space-y-2 py-(--cell-padding)"
          >
            <h2 id={id} className="text-base font-medium">
              {title}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground text-sm">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
