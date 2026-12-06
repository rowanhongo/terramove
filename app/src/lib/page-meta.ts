import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** The live address. Used for canonical links, the sitemap and share previews. */
export const SITE_URL = "https://terramove.netlify.app";

const DEFAULT_TITLE = "TerraMove Tours · Group trips, hikes and city tours in Rwanda";
const DEFAULT_DESCRIPTION =
  "TerraMove Tours Rwanda: group trips and hikes, camping weekends, certified guides and city tours, and affordable stays. Join an upcoming trip or ask us to plan yours.";

interface PageMeta {
  /** Page name; " · TerraMove Tours" is added. Omit for the home page title. */
  title?: string;
  description?: string;
  /** Path or absolute URL of a photo for share previews. */
  image?: string;
  /** Keep this page out of search results (404s, admin). */
  noindex?: boolean;
}

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: "name" | "property", name: string, content: string) =>
  setTag(
    `meta[${key}="${name}"]`,
    () => {
      const m = document.createElement("meta");
      m.setAttribute(key, name);
      return m;
    },
    "content",
    content
  );

/**
 * Gives each page its own title, description, canonical link and share
 * preview, so search engines see distinct pages instead of copies of home.
 */
export function usePageMeta({ title, description, image, noindex }: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} · TerraMove Tours` : DEFAULT_TITLE;
    const desc = description ?? DEFAULT_DESCRIPTION;
    const url = SITE_URL + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
    const img = image ? new URL(image, SITE_URL).href : `${SITE_URL}/og-image.jpg`;

    document.title = fullTitle;
    meta("name", "description", desc);
    meta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    meta("property", "og:title", fullTitle);
    meta("property", "og:description", desc);
    meta("property", "og:url", url);
    meta("property", "og:image", img);
    setTag(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement("link");
        l.rel = "canonical";
        return l;
      },
      "href",
      url
    );
  }, [title, description, image, noindex, pathname]);
}
