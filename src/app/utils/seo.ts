import { useEffect } from "react";

/** Adresse publique canonique de Fééti Play (EX-06). */
const siteUrl = (import.meta.env.VITE_SITE_URL?.trim() || "https://www.feetiplay.com").replace(
  /\/+$/,
  "",
);
const siteName = "Fééti Play";
const defaultDescription =
  "Concerts, spectacles et événements en direct ou en replay : regardez-les sur Fééti Play.";
const defaultImage = `${siteUrl}/logo.png`;

export type PageMeta = {
  /** Titre de la page, sans le nom du site. Absent : page d'accueil. */
  title?: string;
  description?: string;
  /** Chemin canonique ; par défaut le chemin courant. */
  path?: string;
  image?: string;
  type?: "website" | "article";
  /** Page à ne pas indexer (404, écrans techniques). */
  noindex?: boolean;
};

function upsertMeta(attribute: "name" | "property", key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
}

/** Met à jour titre, description, URL canonique et balises de partage de la page affichée. */
export function usePageMeta({ title, description, path, image, type = "website", noindex }: PageMeta) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${siteName}` : `${siteName} — Streaming & billetterie live`;
    const pageDescription = description?.trim() || defaultDescription;
    const url = `${siteUrl}${path ?? window.location.pathname}`;

    document.title = fullTitle;
    upsertMeta("name", "description", pageDescription);
    upsertCanonical(url);
    upsertMeta("property", "og:site_name", siteName);
    upsertMeta("property", "og:locale", "fr_FR");
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", pageDescription);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image || defaultImage);
    upsertMeta("name", "twitter:card", "summary_large_image");

    // La balise robots de l'espace d'administration (aucune ici) n'est jamais retirée ici.
    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"][data-page]');
    if (noindex) {
      if (robots) robots.content = "noindex, follow";
      else {
        const element = document.createElement("meta");
        element.name = "robots";
        element.content = "noindex, follow";
        element.dataset.page = "true";
        document.head.appendChild(element);
      }
    } else {
      robots?.remove();
    }
  }, [title, description, path, image, type, noindex]);
}
