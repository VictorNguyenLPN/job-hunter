import Image from "next/image";
import logoDark from "../../web/public/brand/logo-dark.svg";
import logo from "../../web/public/brand/logo.svg";

const appUrl = new URL(process.env.APP_ORIGIN ?? "http://localhost:3000");

export default function OfficialHomePage() {
  return (
    <>
      <header className="border-border border-b">
        <div className="mx-auto max-w-(--brand-content-max) px-4 py-4 md:px-6 lg:px-12">
          <div className="w-(--brand-logo-width-compact) max-w-full md:w-(--brand-logo-width)">
            <Image
              src={logo}
              alt="Job Hunter"
              className="h-auto w-full dark:hidden"
              preload
            />
            <Image
              src={logoDark}
              alt="Job Hunter"
              className="hidden h-auto w-full dark:block"
            />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-(--brand-content-max) px-4 pt-16 pb-12 md:px-6 md:pt-24 lg:px-12">
        <h1 className="max-w-2xl text-[1.75rem]/9 font-bold tracking-tight md:text-4xl/11">
          Tạo CV theo từng vị trí ứng tuyển
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-base/6">
          Tập hợp kinh nghiệm từ tài liệu của bạn và chọn những gì phù hợp với
          công việc bạn muốn ứng tuyển.
        </p>
        <a
          href={appUrl.href}
          className="bg-primary text-primary-foreground outline-ring mt-8 inline-flex min-h-11 items-center rounded-(--radius) px-4 text-sm font-semibold outline-offset-4 focus-visible:outline-2"
        >
          Mở ứng dụng
        </a>
      </main>
    </>
  );
}
