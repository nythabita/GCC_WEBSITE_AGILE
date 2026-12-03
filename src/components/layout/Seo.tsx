import { useEffect } from "react";
import { useLocation } from "react-router";
import { findJob } from "../../data/growthwork-jobs";
import { fullTitle, metaForPath, OG_IMAGE, SITE_URL } from "../../data/seo";

// Keeps the head in step with the route after client-side navigation. The first load already has
// the right tags: the build writes them into each page's HTML (scripts/prerender-meta.ts).
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaForPath(pathname, findJob);
    const title = fullTitle(meta);
    const url = `${SITE_URL}${pathname}`;
    document.title = title;
    setTag('meta[name="description"]', "content", meta.description);
    setTag('meta[name="robots"]', "content", meta.noindex ? "noindex, nofollow" : "index, follow");
    setTag('link[rel="canonical"]', "href", url);
    setTag('meta[property="og:title"]', "content", title);
    setTag('meta[property="og:description"]', "content", meta.description);
    setTag('meta[property="og:url"]', "content", url);
    setTag('meta[property="og:image"]', "content", `${SITE_URL}${OG_IMAGE}`);
    setTag('meta[name="twitter:title"]', "content", title);
    setTag('meta[name="twitter:description"]', "content", meta.description);
  }, [pathname]);

  return null;
}

function setTag(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}
