# Kalibra · Landing page

Landing page Kalibra untuk closed beta (tugas PPD Bagian 3). Satu halaman, satu CTA: **Gabung waitlist**.

Stack: Next.js 16 (App Router) + Tailwind CSS 4 + Motion, deploy di Vercel.

## Jalanin di laptop

```bash
cd landing
npm install
npm run dev
```

Buka http://localhost:3000. Butuh Node.js 20 ke atas.

## Struktur

| Path | Isi |
| --- | --- |
| `app/page.tsx` | Urutan section: Nav, Hero, Kenapa Kalibra, Sehari bareng Kalibra, Fitur, Harga, FAQ, Waitlist, Footer |
| `components/` | Satu file per section, plus `ui.tsx` (tombol, kartu, chip) |
| `lib/content.ts` | Teks yang sering diganti: harga, chip fitur, FAQ, bubble, **email & Instagram resmi** |
| `app/api/waitlist/route.ts` | `POST /api/waitlist`, nyimpen email ke Google Sheet |
| `apps-script/Code.gs` | Script Google Sheet buat nerima data waitlist |
| `app/privasi`, `app/syarat` | Halaman Kebijakan Privasi dan Syarat & Ketentuan |
| `public/` | Logo dan gambar Kibby |

Anchor yang dipakai nav/footer: `#top`, `#kenapa-kalibra`, `#sehari` (Cara kerja), `#fitur`, `#harga`, `#faq`, `#waitlist`. Tombol paket ngirim `#waitlist?plan=gratis|pro|fakultas`.

## Waitlist ke Google Sheet

1. Bikin Google Sheet baru, kasih nama "Waitlist Kalibra".
2. **Extensions → Apps Script**, hapus isi `Code.gs`, tempel isi `apps-script/Code.gs`, Save.
3. Pilih fungsi `testSetup` di toolbar → **Run** → izinkan akses (Advanced → Go to … → Allow). Tab `Waitlist` bakal muncul di Sheet.
4. (Disarankan) **Project Settings → Script Properties**, tambah `SECRET` = teks acak.
5. **Deploy → New deployment → Web app**. Execute as: *Me*. Who has access: *Anyone*. Deploy.
6. Salin URL yang berakhiran `/exec`. Buka di browser, harusnya muncul `{"status":"ready",...}`.
7. Di Vercel: **Settings → Environment Variables**, isi `WAITLIST_WEBHOOK_URL` (URL tadi) dan `WAITLIST_SECRET` (teks yang sama dengan langkah 4), lalu **Redeploy**.
8. Cek: buka `https://<domain-kamu>/api/waitlist`, harus `{"configured":true,"secret":true}`. Terus coba daftar pakai email kamu sendiri dan lihat barisnya muncul di Sheet.

Sheet bakal keisi kolom `createdAt, email, plan, source`. Email dobel nggak ditulis ulang, pengunjung dapet pesan "udah terdaftar".

Kalau `WAITLIST_WEBHOOK_URL` belum diisi: di laptop dan preview, form tetap jalan dan entrinya cuma masuk log. Di production, form nampilin "Gagal nyimpen" supaya nggak ada email yang hilang diem-diem.

Kalau `Code.gs` diubah: **Deploy → Manage deployments → Edit → Version: New version** (URL tetap sama).

## Deploy ke Vercel

1. Vercel → **Add New → Project** → import `4aakbar/Kalibra`.
2. **Root Directory: `landing`**. Framework otomatis kebaca Next.js.
3. Isi env var di atas (boleh nyusul).
4. Deploy. Setiap push ke `main` otomatis jadi versi live, setiap PR dapet link preview.

## Catatan konten

- Email dan Instagram resmi diatur di `CONTACT_EMAIL` dan `INSTAGRAM_URL` (`lib/content.ts`). Kalau dikosongin, "Kontak" dan "Hubungi kami" diarahkan ke form waitlist dan link Instagram disembunyikan.
- Chip "Kalender offline" dihapus karena nggak ada di PRD dan Product Launch Plan.
