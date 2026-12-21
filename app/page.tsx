import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <header className="border-border border-b">
        <div className="mx-auto max-w-(--brand-content-max) px-4 py-4 md:px-6 lg:px-12">
          <div className="w-(--brand-logo-width-compact) max-w-full md:w-(--brand-logo-width)">
            <Image
              src="/brand/logo.svg"
              alt="Job Hunter"
              width={398}
              height={104}
              className="h-auto w-full dark:hidden"
            />
            <Image
              src="/brand/logo-dark.svg"
              alt="Job Hunter"
              width={398}
              height={104}
              className="hidden h-auto w-full dark:block"
            />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-(--brand-content-max) px-4 pt-16 pb-12 md:px-6 md:pt-24 lg:px-12">
        <h1 className="max-w-2xl text-[1.75rem]/9 font-bold tracking-tight md:text-4xl/11">
          Tạo CV theo từng vị trí ứng tuyển
        </h1>
        <p className="text-muted-foreground mt-4 text-base/6">
          Ứng dụng đang được phát triển.
        </p>
      </main>
    </>
  );
}
