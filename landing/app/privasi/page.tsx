import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Kebijakan Privasi · Kalibra",
  description: "Data apa yang dikumpulkan landing page dan waitlist Kalibra, dan buat apa.",
};

export default function PrivasiPage() {
  return (
    <LegalPage title="Kebijakan Privasi" updated="6 Desember 2026">
      <p>
        Halaman ini menjelaskan data apa yang kami kumpulkan lewat situs dan waitlist Kalibra, buat apa datanya dipakai,
        dan apa hak kamu. Kalibra masih tahap pengembangan oleh Kelompok 11 PPD Fasilkom UI, jadi kebijakan ini bisa
        diperbarui sebelum aplikasinya rilis.
      </p>
      <h2>Data yang kami kumpulkan</h2>
      <ul>
        <li>Alamat email yang kamu isi di form waitlist.</li>
        <li>Paket yang kamu pilih (kalau ada) dan bagian halaman tempat kamu klik tombol daftar.</li>
        <li>Waktu pendaftaran.</li>
      </ul>
      <p>Kami tidak meminta nama, nomor HP, atau data jadwal apa pun di situs ini.</p>
      <h2>Buat apa datanya dipakai</h2>
      <ul>
        <li>Ngabarin kamu saat closed beta Kalibra dibuka.</li>
        <li>Menghitung minat terhadap tiap paket, sebagai bahan riset produk.</li>
      </ul>
      <p>Kami tidak menjual atau membagikan email kamu ke pihak lain, dan tidak mengirim spam.</p>
      <h2>Penyimpanan</h2>
      <p>
        Data waitlist disimpan di Google Sheet milik tim yang hanya bisa diakses anggota tim. Situs ini di-hosting di
        Vercel.
      </p>
      <h2>Hak kamu</h2>
      <p>
        Kamu bisa minta email kamu dihapus dari waitlist kapan aja dengan membalas email dari kami atau menghubungi tim
        Kalibra.
      </p>
    </LegalPage>
  );
}
