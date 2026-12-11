import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Berapa lama pengerjaan proyek?",
    answer: "Tergantung cakupan. Pendampingan tugas kecil biasanya 1-3 hari, landing page atau company profile beberapa minggu, sedangkan sistem kustom (ERP, integrasi AI) ditentukan setelah brief dan pembagian tahap.",
  },
  {
    question: "Apakah ada dukungan setelah proyek selesai?",
    answer: "Ya. Untuk proyek bisnis, perbaikan bug pada fitur yang disepakati ditangani setelah serah terima. Maintenance rutin, keamanan, dan fitur baru bisa dibuat sebagai paket terpisah.",
  },
  {
    question: "Bagaimana cara berkomunikasi selama proyek?",
    answer: "Lewat WhatsApp untuk komunikasi harian, dengan laporan perkembangan berkala pada proyek yang lebih besar.",
  },
  {
    question: "Apakah bisa melanjutkan kode yang sudah ada?",
    answer: "Bisa, terutama untuk Next.js, React, Laravel, dan Node.js. Kami cek dulu kondisi kodenya sebelum menentukan estimasi.",
  },
];

export function FAQ() {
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
        {FAQS.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-border/40 bg-card/50 rounded-3xl overflow-hidden px-6">
            <AccordionTrigger className="font-serif text-xl md:text-2xl text-left hover:text-primary transition-colors py-6">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="font-sans text-muted-foreground text-base leading-relaxed pb-6">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}