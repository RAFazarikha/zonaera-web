export type Segment = "bisnis" | "akademik";

export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  waText: string;
};

export const ACADEMIC_PLANS: Plan[] = [
  {
    id: "task",
    name: "Paket Task & Mini Project",
    price: "Mulai dari Rp 75.000",
    period: " / tugas",
    description: "Untuk tugas kuliah, praktikum, atau mini project. Cepat dan rapi, dengan maksimal 5 kali revisi.",
    features: [
      "Kode bersih & terdokumentasi",
      "Maksimal 5 kali revisi",
      "Estimasi waktu cepat (1-3 hari)",
      "Asistensi singkat via chat",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan Paket Task & Mini Project. Boleh konsultasi?",
  },
  {
    id: "skripsi",
    name: "Pendampingan Teknis Skripsi",
    price: "Mulai dari Rp 1.200.000",
    period: " / proyek",
    description: "Sistem lengkap — dari riset hingga deployment. Termasuk arsitektur DB, dokumentasi, & asistensi koding.",
    features: [
      "Analisis kebutuhan & alur sistem",
      "Desain database & API",
      "Implementasi full-stack (Next.js / Laravel)",
      "Dokumentasi alur, kode, & user guide",
      "Sesi asistensi koding hingga sidang",
      "Maksimal 5 kali revisi",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan Pendampingan Teknis Skripsi. Boleh konsultasi?",
  },
];

export const BUSINESS_PLANS: Plan[] = [
  {
    id: "company",
    name: "Company Profile & Landing Page",
    price: "Mulai dari Rp 5.000.000",
    period: " / proyek",
    description: "Siap pakai, SEO friendly, integrasi domain & hosting, dan responsif di semua perangkat.",
    features: [
      "Desain modern & mobile-responsive",
      "Optimasi SEO dasar (meta, sitemap, schema)",
      "Integrasi domain & hosting",
      "Analytics & performance tuning",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan paket Company Profile & Landing Page. Boleh konsultasi?",
  },
  {
    id: "custom",
    name: "Custom ERP & Integrasi AI",
    price: "Hubungi kami",
    period: "",
    description: "Modul bisnis kompleks, integrasi database, otomasi bot AI, dan dukungan prioritas.",
    features: [
      "Arsitektur mikroservis / monolitik",
      "Integrasi database & API eksternal",
      "AI bot WhatsApp / Telegram",
      "Dokumentasi lengkap & pelatihan tim",
      "Dukungan prioritas & maintenance",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan Custom ERP & Integrasi AI. Boleh konsultasi?",
  },
  {
    id: "hosting-subdomain",
    name: "Hosting Subdomain",
    price: "Rp 750.000",
    period: " / tahun",
    description: "Website Anda online di klien.zonaera.dev, siap pakai tanpa urus server.",
    features: [
      "Hosting & SSL",
      "Backup mingguan",
      "Setup sekali bayar Rp 250.000",
      "Maintenance opsional Rp 150.000 / bulan",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan paket Hosting Subdomain. Boleh konsultasi?",
  },
  {
    id: "hosting-domain",
    name: "Hosting Domain Custom",
    price: "Rp 750.000",
    period: " / tahun + domain",
    description: "Pakai domain sendiri (.com, .id, dll). Domain dibeli atas nama Anda.",
    features: [
      "Hosting, SSL & backup mingguan",
      "Biaya domain sesuai registrar + 20% biaya pengelolaan",
      "Setup sekali bayar Rp 250.000",
      "Maintenance opsional Rp 150.000 / bulan",
    ],
    waText: "Halo ZONAERA, saya tertarik dengan paket Hosting Domain Custom. Boleh konsultasi?",
  },
];

export const PLANS: Record<Segment, Plan[]> = {
  bisnis: BUSINESS_PLANS,
  akademik: ACADEMIC_PLANS,
};
