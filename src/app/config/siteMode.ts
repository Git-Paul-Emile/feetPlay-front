/**
 * Séparation espace public / espace d'administration (FEETI-SPEC-DNS-001, R2/R3, EX-02/EX-04).
 *
 * - www.feetiplay.com   → site public : les écrans d'administration n'y sont pas servis.
 * - admin.feetiplay.com → back-office : /admin/* uniquement.
 *
 * Séparation d'interface : la sécurité réelle reste côté serveur (requireRole sur /api/admin).
 * En développement local, les deux espaces restent accessibles sur localhost.
 */
const configuredAdminHostname = import.meta.env.VITE_ADMIN_HOSTNAME?.trim().toLowerCase();
const currentHostname = typeof window === 'undefined' ? '' : window.location.hostname.toLowerCase();

const isAdminHost = configuredAdminHostname
  ? currentHostname === configuredAdminHostname
  : currentHostname.startsWith('admin.');

export const allowAdminArea = isAdminHost || import.meta.env.DEV;
export const allowPublicArea = !isAdminHost || import.meta.env.DEV;

/** URL d'un chemin du site public (www.). En développement local, les deux espaces partagent localhost. */
export function publicSiteUrl(path: string): string {
  if (import.meta.env.DEV) return path;
  const base = currentHostname.replace(/^admin\./, '').replace(/^www\./, '');
  return `https://www.${base}${path}`;
}

/** URL absolue d'un chemin sur le domaine d'administration. */
export function adminSiteUrl(path: string): string {
  const hostname = configuredAdminHostname ?? `admin.${currentHostname.replace(/^www\./, '')}`;
  return `https://${hostname}${path}`;
}
