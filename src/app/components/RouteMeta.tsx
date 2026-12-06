import { useLocation } from 'react-router';
import { usePageMeta, type PageMeta } from '../utils/seo';

/**
 * Balises SEO des pages publiques à contenu fixe (EX-06).
 * Les pages de détail (événement, chaîne, créateur, vidéo) posent leurs propres balises :
 * leur chemin est absent de cette table pour ne pas les écraser.
 */
const staticMeta: Record<string, PageMeta> = {
  '/': {},
  '/live': { title: 'En direct', description: 'Les événements diffusés en ce moment sur Fééti Play.' },
  '/replay': { title: 'Replay', description: 'Revivez concerts, spectacles et événements en replay.' },
  '/chaines': { title: 'Chaînes', description: 'Toutes les chaînes des organisateurs et créateurs sur Fééti Play.' },
  '/agenda': { title: 'Agenda', description: 'Les prochains événements diffusés sur Fééti Play.' },
  '/events': { title: 'Événements', description: 'Tous les événements en streaming sur Fééti Play.' },
  '/createurs': { title: 'Créateurs', description: 'Découvrez les créateurs de contenu de Fééti Play.' },
  '/about': { title: 'À propos', description: 'Fééti Play, la plateforme de streaming d’événements de l’écosystème Fééti.' },
  '/press': { title: 'Presse', description: 'Espace presse de Fééti Play.' },
  '/help': { title: 'Aide', description: 'Réponses aux questions sur le streaming, les billets et votre compte.' },
  '/contact': { title: 'Nous contacter', description: 'Écrivez à l’équipe Fééti Play.' },
};

function RouteMetaFor({ meta, path }: { meta: PageMeta; path: string }) {
  usePageMeta({ ...meta, path });
  return null;
}

export function RouteMeta() {
  const { pathname } = useLocation();
  const meta = staticMeta[pathname];
  return meta ? <RouteMetaFor meta={meta} path={pathname} /> : null;
}
