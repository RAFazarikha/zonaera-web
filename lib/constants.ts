export const CONTACT_INFO = {
  whatsappNumber: "6285179836336",
  email: "contact@zonaera.com", // TODO: konfirmasi domain email (zonaera.dev?)
};

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const DEFAULT_WA_URL = waLink(
  "Halo ZONAERA, saya ingin konsultasi mengenai layanan web."
);
