import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/lib/content";

/** On sub-pages the anchors need to point back to the home page. */
export function Footer({ base = "" }: { base?: string }) {
  const contact = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : `${base}#waitlist`;
  const cols = [
    {
      title: "Produk",
      links: [
        { label: "Cara kerja", href: `${base}#sehari` },
        { label: "Fitur", href: `${base}#fitur` },
        { label: "Harga", href: `${base}#harga` },
        { label: "FAQ", href: `${base}#faq` },
      ],
    },
    {
      title: "Kalibra",
      links: [
        { label: "Tentang kami", href: `${base}#kenapa-kalibra` },
        { label: "Kontak", href: contact },
        ...(INSTAGRAM_URL ? [{ label: "Instagram", href: INSTAGRAM_URL, external: true }] : []),
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Kebijakan Privasi", href: "/privasi" },
        { label: "Syarat & Ketentuan", href: "/syarat" },
      ],
    },
  ];

  return (
    <footer className="border-t-2 border-ink bg-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-14 md:px-10 xl:px-0">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-[330px]">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src="/logo.png" alt="" width={36} height={36} className="rounded-[10px]" />
              <span className="font-display text-[24px] font-bold tracking-tight text-ink">Kalibra</span>
            </Link>
            <p className="mt-4 text-[15px] text-ink-500">Asisten jadwal berbasis chat untuk mahasiswa.</p>
            {(CONTACT_EMAIL || INSTAGRAM_URL) && (
              <ul className="mt-5 flex flex-col gap-1.5 text-[15px]">
                {CONTACT_EMAIL && (
                  <li>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-ink transition-colors hover:text-brand">
                      <svg viewBox="0 0 20 20" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" />
                        <path d="m3.5 6 6.5 5 6.5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                )}
                {INSTAGRAM_URL && (
                  <li>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-ink transition-colors hover:text-brand"
                    >
                      <svg viewBox="0 0 20 20" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <rect x="2.5" y="2.5" width="15" height="15" rx="4.5" />
                        <circle cx="10" cy="10" r="3.4" />
                        <circle cx="14.4" cy="5.6" r="0.9" fill="currentColor" stroke="none" />
                      </svg>
                      @{INSTAGRAM_URL.replace(/\/$/, "").split("/").pop()}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-bold tracking-[0.06em] text-ink-500">{c.title}</p>
                <ul className="mt-3 flex flex-col gap-1">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...("external" in l && l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-block py-1.5 text-[15px] text-ink transition-colors hover:text-brand"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-ink-500 sm:flex-row">
          <p>© 2026 Kalibra · Kelompok 11 PPD, Fasilkom UI</p>
          <p>Dibuat di Depok</p>
        </div>
      </div>
    </footer>
  );
}
