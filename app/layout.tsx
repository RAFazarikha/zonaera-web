import type { Metadata } from "next";
import "./globals.css";
import { Manrope, Bodoni_Moda, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION_ID } from "@/lib/seo";
import { CONTACT_INFO } from "@/lib/constants";
import { AREA_SERVED, SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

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

const SITE_DESC = "Jasa pembuatan website UMKM, company profile, ERP, dan otomasi AI di Surabaya, Lamongan, dan secara online, serta pendampingan koding mahasiswa.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ZONAERA | Jasa Web untuk Bisnis & Mahasiswa", template: `%s | ${SITE_NAME}` },
  description: SITE_DESC,
  openGraph: { siteName: SITE_NAME, locale: "id_ID", type: "website" },
  icons: { icon: "/zonaera-logo.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/zonaera-logo.svg`,
      email: SITE_EMAIL,
      description: SITE_DESC,
      areaServed: AREA_SERVED,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${CONTACT_INFO.whatsappNumber}`,
        contactType: "customer service",
        availableLanguage: "id",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "id",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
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
        <JsonLd data={jsonLd} />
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