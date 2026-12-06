/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Domaine du back-office, ex. admin.feetiplay.com (vide = détection de « admin. »). */
  readonly VITE_ADMIN_HOSTNAME?: string;
  /** "true" uniquement en test : propose le rôle administrateur à l'inscription. */
  readonly VITE_ENABLE_ADMIN_SIGNUP?: string;
  /** Adresse publique canonique (SEO), ex. https://www.feetiplay.com */
  readonly VITE_SITE_URL?: string;
}

declare module "figma:asset/*" {
  const src: string;
  export default src;
}
