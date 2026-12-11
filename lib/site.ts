export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://zonaera.web.id").replace(/\/+$/, "");
export const SITE_NAME = "ZONAERA";
export const SITE_EMAIL = "halo@zonaera.web.id";
// Constant on purpose: client subdomains must not follow a local or staging SITE_URL.
export const CLIENT_HOST = "klien.zonaera.web.id";
