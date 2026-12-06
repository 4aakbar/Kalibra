import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan · Kalibra",
  description: "Ketentuan penggunaan situs dan waitlist closed beta Kalibra.",
};

export default function SyaratPage() {
  return (
    <LegalPage title="Syarat & Ketentuan" updated="6 Desember 2026">
      <p>
        Dengan memakai situs ini dan mendaftar waitlist Kalibra, kamu setuju dengan ketentuan berikut. Kalibra adalah
        proyek produk digital Kelompok 11 PPD Fasilkom UI yang masih dalam pengembangan.
      </p>
      <h2>Waitlist dan closed beta</h2>
      <ul>
        <li>Mendaftar waitlist gratis dan tidak mengikat.</li>
        <li>Kursi closed beta terbatas. Mendaftar tidak menjamin kamu langsung dapat akses.</li>
        <li>Jadwal closed beta (rencana Januari 2027) bisa berubah.</li>
      </ul>
      <h2>Harga</h2>
      <p>
        Harga yang tercantum adalah harga peluncuran dan bisa berubah setelah closed beta. Tidak ada pembayaran yang
        diambil lewat situs ini.
      </p>
      <h2>Fitur</h2>
      <p>
        Fitur yang ditampilkan menggambarkan rencana produk. Detail dan ketersediaannya bisa berbeda saat aplikasi
        dirilis.
      </p>
      <h2>Perubahan</h2>
      <p>Ketentuan ini bisa kami perbarui. Tanggal di atas menunjukkan versi terbaru.</p>
    </LegalPage>
  );
}
