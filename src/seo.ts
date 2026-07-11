import { useEffect } from "react";

type Seo = {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSeo(seo: Seo) {
  useEffect(() => {
    document.title = seo.title;
    if (seo.description) upsertMeta("name", "description", seo.description);
    upsertMeta("property", "og:title", seo.ogTitle ?? seo.title);
    if (seo.ogDescription ?? seo.description)
      upsertMeta("property", "og:description", seo.ogDescription ?? seo.description!);
    if (seo.ogImage) upsertMeta("property", "og:image", seo.ogImage);
    upsertMeta("name", "robots", seo.noindex ? "noindex" : "index,follow");
  }, [seo.title, seo.description, seo.ogTitle, seo.ogDescription, seo.ogImage, seo.noindex]);
}
