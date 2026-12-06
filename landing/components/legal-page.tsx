import Link from "next/link";
import { Footer } from "./footer";
import { Logo } from "./ui";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="px-3 pt-4 md:pt-6">
        <div className="mx-auto flex max-w-[760px] items-center justify-between rounded-full border-2 border-ink bg-white/80 py-2 pl-4 pr-2 shadow-hard">
          <Link href="/" aria-label="Kalibra, kembali ke beranda">
            <Logo size={32} textClass="text-[20px]" />
          </Link>
          <Link href="/" className="btn btn-soft !min-h-[44px] !px-5 !text-[14px]">
            ← Beranda
          </Link>
        </div>
      </header>
      <main className="bg-[linear-gradient(180deg,#F1EEFF_0%,#FFF9F0_40%,#FFFFFF_100%)]">
        <article className="mx-auto max-w-[760px] px-5 pb-20 pt-14 md:pt-20">
          <p className="eyebrow">Legal</p>
          <h1 className="h-section mt-3 text-ink">{title}</h1>
          <p className="mt-3 text-[14px] text-ink-500">Terakhir diperbarui: {updated}</p>
          <div className="mt-10 space-y-6 text-[16px] leading-[1.7] text-ink-700 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </article>
      </main>
      <Footer base="/" />
    </>
  );
}
