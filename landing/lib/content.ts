/**
 * Semua teks dan link yang sering diganti ada di sini.
 * Ganti CONTACT_EMAIL dan INSTAGRAM_URL begitu akun resminya ada.
 */

/** Domain live. Ganti setelah deploy kalau beda. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Email resmi. Kosong = tombol Kontak / Hubungi kami diarahkan ke form waitlist. */
export const CONTACT_EMAIL = "";

/** Link Instagram. Kosong = link Instagram di footer disembunyikan. */
export const INSTAGRAM_URL = "";

export const NAV_LINKS = [
  { href: "#sehari", id: "sehari", label: "Cara kerja" },
  { href: "#fitur", id: "fitur", label: "Fitur" },
  { href: "#harga", id: "harga", label: "Harga" },
  { href: "#faq", id: "faq", label: "FAQ" },
] as const;

export const HERO_CHECKS = [
  "Gratis untuk fitur inti",
  "Nggak ada yang tersimpan tanpa konfirmasi",
  "Ngerti bahasa sehari-hari",
];

export const SOURCE_BUBBLES = [
  { front: "Grup WhatsApp", bg: "bg-mint-soft", rot: -3 },
  { front: "SCeLe", bg: "bg-sky-soft", rot: 2 },
  { front: "Email kampus", bg: "bg-sun-soft", rot: -1 },
  { front: "Notes HP", bg: "bg-coral-soft", rot: 2 },
  { front: "Chat ke diri sendiri", bg: "bg-lav", rot: 1.5 },
  { front: "Ingatan doang", bg: "bg-white", rot: -2 },
];

/** Fitur Kalibra yang muncul gantian tiap bubble di-hover / di-tap. */
export const FEATURE_POOL = [
  "Input suara",
  "Pengingat deadline",
  "Catat lewat chat",
  "Deteksi bentrok",
  "Kalender 3 tampilan",
  "Ringkasan harian",
  "AI Schedule Assistant",
  "Tempel chat grup",
  "Saran waktu kosong",
  "Import jadwal .ics",
  "Tandai selesai dari notif",
  "Warna per kategori",
  "Kibby nanya balik",
  "Ringkasan mingguan",
  "Tunda pengingat",
  "Statistik komitmen",
];

export type PlanId = "gratis" | "pro" | "fakultas";

export const PLANS = [
  {
    id: "gratis" as PlanId,
    name: "Gratis",
    price: "Rp0",
    sub: "Selamanya",
    chips: ["Catat lewat chat", "Kalender 3 tampilan", "Pengingat"],
    cta: "Gabung waitlist",
  },
  {
    id: "pro" as PlanId,
    name: "Kalibra Pro",
    price: "Rp19.900/bln",
    sub: "atau Rp199.900/tahun",
    chips: [
      "Semua fitur unlocked",
      "AI Schedule Assistant",
      "Input suara",
      "Deteksi bentrok + saran waktu",
      "Import & ekspor jadwal (.ics)",
      "Ringkasan harian & mingguan",
      "Statistik komitmen",
    ],
    cta: "Gabung waitlist Pro",
  },
  {
    id: "fakultas" as PlanId,
    name: "Fakultas",
    price: "Open for negotiation",
    sub: "Untuk BEM, himpunan, atau fakultas",
    chips: [
      "Akun Pro untuk banyak anggota",
      "Schedule sharing antar anggota",
      "Calibration jadwal bareng tim",
      "Satu tagihan",
    ],
    cta: "Hubungi kami",
  },
];

export const FAQS = [
  {
    q: "Kalibra gratis nggak?",
    a: "Fitur inti (catat lewat chat, kalender, pengingat) gratis. Kalibra Pro Rp19.900/bulan buat fitur tambahan seperti AI Schedule Assistant, input suara, deteksi bentrok, dan ringkasan jadwal.",
  },
  {
    q: "Kapan aplikasinya bisa dipakai?",
    a: "Closed beta dibuka Januari 2027 buat mahasiswa Fasilkom UI yang udah gabung waitlist. Kami kabarin lewat email begitu akses kamu siap.",
  },
  {
    q: "Bedanya sama Google Calendar apa?",
    a: "Di Google Calendar kamu isi form satu-satu. Di Kalibra cukup ketik kayak chat ke temen, misal “kuis Alin Kamis jam 10 di 2.2304”, terus Kibby yang bikinin drafnya lengkap sama pengingat.",
  },
  {
    q: "Kalau AI-nya salah nangkep jadwalku?",
    a: "Tenang, nggak ada yang tersimpan sebelum kamu tekan Simpan. Kamu selalu lihat draf dulu dan bisa edit isinya. Kalau ada info yang kurang, Kibby nanya balik sebelum bikin draf.",
  },
  {
    q: "Data jadwalku aman?",
    a: "Jadwalmu cuma dipakai buat ngejalanin fitur Kalibra dan nggak dijual ke pihak lain. Kamu bisa hapus akun beserta semua datamu kapan aja langsung dari aplikasi.",
  },
  {
    q: "Bisa di iPhone dan Android?",
    a: "Bisa. Kalibra dibikin buat iPhone dan Android sekaligus.",
  },
];
