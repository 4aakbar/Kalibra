import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { MotionRoot } from "@/components/motion-root";
import { SITE_URL } from "@/lib/content";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Asisten jadwal berbasis chat buat mahasiswa. Ketik jadwalmu pakai bahasa sehari-hari, Kalibra yang bikin draf, nyimpen ke kalender, dan ngingetin. Gabung waitlist closed beta.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kalibra · Ketik aja. Kalibra yang nyatet.",
  description,
  openGraph: {
    title: "Kalibra · Ketik aja. Kalibra yang nyatet.",
    description,
    locale: "id_ID",
    type: "website",
    siteName: "Kalibra",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalibra · Ketik aja. Kalibra yang nyatet.",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#3B2BD0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
