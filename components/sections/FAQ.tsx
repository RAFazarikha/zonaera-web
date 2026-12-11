import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type QA = { question: string; answer: string };

const KOMUNIKASI: QA = {
  question: "Bagaimana cara berkomunikasi selama proyek?",
  answer: "Lewat WhatsApp untuk komunikasi harian, dengan laporan perkembangan berkala pada proyek yang lebih besar.",
};

const FAQS: Record<"home" | "bisnis" | "akademik", QA[]> = {
  home: [
    {
      question: "Daerah mana saja yang dilayani?",
      answer: "Kami melayani klien di Surabaya dan Lamongan, serta daerah lain secara online.",
    },
    {
      question: "Bagaimana cara memulai?",
      answer: "Isi brief singkat di halaman Brief atau hubungi kami lewat WhatsApp. Setelah kebutuhannya jelas, kami sampaikan cakupan dan estimasinya.",
    },
    {
      question: "Berapa lama pengerjaan proyek?",
      answer: "Tergantung cakupan. Pendampingan tugas kecil biasanya 1-3 hari, landing page atau company profile beberapa minggu, sedangkan sistem kustom ditentukan setelah brief dan pembagian tahap.",
    },
    KOMUNIKASI,
  ],
  bisnis: [
    {
      question: "Berapa biaya pembuatan website company profile atau landing page?",
      answer: "Mulai dari Rp 5.000.000 per proyek. Biaya akhir mengikuti cakupan yang disepakati setelah brief. ERP dan integrasi AI dihitung sesuai kebutuhan.",
    },
    {
      question: "Bagaimana dengan domain dan hosting?",
      answer: "Paket company profile mencakup integrasi domain dan hosting. Biaya hosting tahunan ada di paket Hosting Subdomain atau Hosting Domain Custom; domain custom dibeli atas nama Anda.",
    },
    {
      question: "Berapa lama pembuatannya?",
      answer: "Landing page atau company profile biasanya beberapa minggu. Sistem kustom seperti ERP ditentukan setelah brief dan pembagian tahap.",
    },
    {
      question: "Apakah ada dukungan setelah proyek selesai?",
      answer: "Ya. Perbaikan bug pada fitur yang disepakati ditangani setelah serah terima. Maintenance rutin, keamanan, dan fitur baru bisa dibuat sebagai paket terpisah, kecuali yang sudah tercakup dalam paket Custom ERP.",
    },
    {
      question: "Apakah bisa melanjutkan kode yang sudah ada?",
      answer: "Bisa, terutama untuk Next.js, React, Laravel, dan Node.js. Kami cek dulu kondisi kodenya sebelum menentukan estimasi.",
    },
    KOMUNIKASI,
  ],
  akademik: [
    {
      question: "Apakah ZONAERA mengerjakan skripsi atau tugas saya?",
      answer: "Tidak. Anda yang mengerjakan. Kami membimbing lewat penjelasan, review kode, dan debugging bersama, supaya Anda paham dan bisa menjelaskannya sendiri.",
    },
    {
      question: "Topik apa saja yang bisa didampingi?",
      answer: "Project web dan sistem informasi, termasuk GIS, clustering, dan sistem pendukung keputusan (SPK), terutama dengan Next.js, React, Laravel, dan Node.js.",
    },
    {
      question: "Berapa lama pendampingannya?",
      answer: "Tugas atau mini project biasanya 1-3 hari. Pendampingan skripsi mengikuti jadwal Anda, dengan sesi asistensi koding hingga sidang.",
    },
    {
      question: "Apa yang perlu disiapkan sebelum konsultasi?",
      answer: "Judul atau deskripsi tugas, ketentuan dari dosen, deadline, dan kode yang sudah ada kalau sudah mulai.",
    },
  ],
};

export function FAQ({ page }: { page: keyof typeof FAQS }) {
  return (
    <section className="container mx-auto px-6 max-w-200 scroll-mt-32">
      <div className="text-center mb-12 flex flex-col items-center">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          FAQ
        </span>
        <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground">
          Pertanyaan yang Sering Diajukan
        </h2>
      </div>

      <Accordion defaultValue={["item-0"]} className="w-full space-y-4">
        {FAQS[page].map((faq, index) => (
          <AccordionItem key={faq.question} value={`item-${index}`} className="border-border/40 bg-card/50 rounded-3xl overflow-hidden px-6">
            <AccordionTrigger className="font-serif text-xl md:text-2xl text-left hover:text-primary transition-colors py-6">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent hiddenUntilFound className="font-sans text-muted-foreground text-base leading-relaxed pb-6">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}