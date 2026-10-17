import type { Metadata } from "next";
import "./globals.css";
import { Manrope, Bodoni_Moda, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: 'swap',
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: 'swap',
});

const SITE_DESC = "Jasa pembuatan website dan sistem untuk bisnis (company profile, ERP, otomasi AI) serta pendampingan teknis website tugas dan skripsi untuk mahasiswa.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zonaera.dev"),
  title: { default: "ZONAERA | Jasa Web untuk Bisnis & Mahasiswa", template: "%s | ZONAERA" },
  description: SITE_DESC,
  openGraph: { siteName: "ZONAERA", locale: "id_ID", type: "website", url: "/" },
  icons: { icon: "/zonaera-logo.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ZONAERA",
  url: "https://zonaera.dev",
  description: SITE_DESC,
  areaServed: "ID",
  availableLanguage: "id",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${manrope.variable} ${bodoni.variable} ${jetbrains.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}