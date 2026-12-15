// Page titles, descriptions and indexing rules, one place for both the browser and the build.
// The browser (components/layout/Seo.tsx) updates the head on every navigation; the build
// (scripts/prerender-meta.ts) writes one HTML file per route with the same tags, so link previews
// (WhatsApp, LinkedIn, Instagram) and search engines see them without running JavaScript.
// Keep this file free of imports: Node runs it directly during the build.

// Change this when the site moves to its own domain: canonical URLs, og:url and the sitemap use it.
export const SITE_URL = "https://gcc-website-agile.vercel.app";
export const SITE_NAME = "Growth Consulting Club";
export const OG_IMAGE = "/og-image.jpg";

export type PageMeta = {
  title: string;
  description: string;
  // Pages that need a login, forms and the not-found page stay out of search results and the sitemap.
  noindex?: boolean;
};

const DEFAULT_DESCRIPTION =
  "Growth Consulting Club (GCC) adalah komunitas pengembangan profesional bagi mahasiswa untuk belajar consulting, berlatih studi kasus, dan berkontribusi di proyek nyata.";

// Public pages, in sitemap order.
export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "Growth Consulting Club — Think Structurally, Solve Strategically",
    description: DEFAULT_DESCRIPTION,
  },
  "/privacy-policy": {
    title: "Kebijakan Privasi",
    description: "Draf informasi penggunaan data akun dan pengajuan program GCC.",
    noindex: true,
  },
  "/about": {
    title: "About GCC",
    description: "Kenali Growth Consulting Club: perjalanan, tujuan, dan orang-orang di balik komunitas pengembangan consulting untuk mahasiswa.",
  },
  "/programs": {
    title: "Program GCC",
    description: "Tiga jalur bertumbuh bersama GCC: GrowthCamp untuk belajar, GrowthWork untuk proyek konsultan, dan GrowthClient untuk tantangan bisnis UMKM.",
  },
  "/learn": {
    title: "Learn",
    description: "Bangun fondasi consulting: cara berpikir terstruktur, problem solving, dan komunikasi rekomendasi bersama GCC.",
  },
  // Halaman lama, sekarang dialihkan ke /learn (App.tsx). Tetap ditulis supaya file HTML-nya ada untuk link lama.
  "/learn/growthcamp": {
    title: "GrowthCamp",
    description: "GrowthCamp adalah bootcamp intensif GCC untuk membangun fondasi consulting dan problem solving sebelum terjun ke proyek.",
    noindex: true,
  },
  // Arsip batch GrowthCamp (id sama dengan archiveBatches di learn-community-content.ts). Ditulis per path supaya
  // prerender membuat file HTML-nya, jadi tidak perlu rewrite baru di vercel.json.
  "/learn/growthcamp/arsip/growthcamp-2026": {
    title: "Arsip GrowthCamp 2026",
    description: "Materi, dokumentasi, serta rating dan ulasan alumni GrowthCamp 2026.",
  },
  "/learn/growthcamp/arsip/growthcamp-2025": {
    title: "Arsip GrowthCamp 2025",
    description: "Materi, dokumentasi, serta rating dan ulasan alumni GrowthCamp 2025.",
  },
  "/apply": {
    title: "Apply",
    description: "Ubah hasil belajar jadi dampak nyata: ikut proyek konsultan lewat GrowthWork, atau ajukan tantangan bisnis UMKM lewat GrowthClient.",
  },
  "/apply/growthwork": {
    title: "GrowthWork — Proyek Konsultan",
    description: "Cari dan lamar proyek konsultan berbasis proyek di berbagai industri bersama tim GrowthWork GCC.",
  },
  "/apply/growthclient": {
    title: "GrowthClient — Ajukan Tantangan Bisnis",
    description: "Pemilik UMKM dapat menceritakan tantangan bisnisnya agar GCC meninjau kemungkinan kolaborasi lewat GrowthClient.",
  },
  "/grow": {
    title: "Grow",
    description: "Terus kembangkan diri setelah belajar dan praktik: kenali arah pengembanganmu dan kesempatan berikutnya bersama GCC.",
  },
  "/assessment": {
    title: "Temukan Jalurmu",
    description: "Pilih pernyataan yang paling sesuai dengan tujuanmu dan temukan program GCC yang tepat untuk memulai.",
  },
  // Behind a login or a form: reachable, but not for search results.
  "/login": { title: "Masuk", description: "Masuk ke GCC dengan akun Google untuk mengirim pengajuan program.", noindex: true },
  "/profil": { title: "Profil", description: DEFAULT_DESCRIPTION, noindex: true },
  "/pengajuan": { title: "Pengajuan Saya", description: DEFAULT_DESCRIPTION, noindex: true },
  "/learn/growthcamp/form": { title: "Daftar GrowthCamp", description: DEFAULT_DESCRIPTION, noindex: true },
  "/apply/growthclient/form": { title: "Ajukan Kasus Bisnis", description: DEFAULT_DESCRIPTION, noindex: true },
};

export const notFoundMeta: PageMeta = {
  title: "Halaman tidak ditemukan",
  description: "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
  noindex: true,
};

// The fields of a GrowthWork listing that its page title and description use.
export type JobForMeta = { id: string; title: string; company: string; industry: string; description: string };

export const jobMeta = (job: JobForMeta): PageMeta => ({
  title: `${job.title} — GrowthWork`,
  description: job.description,
});

export const jobApplyMeta = (job: JobForMeta): PageMeta => ({
  title: `Lamar ${job.title}`,
  description: job.description,
  noindex: true,
});

// "About GCC" becomes "About GCC — Growth Consulting Club"; the home title already names the club.
export const fullTitle = (meta: PageMeta) => (meta.title.includes(SITE_NAME) ? meta.title : `${meta.title} — ${SITE_NAME}`);

// Resolves any pathname. findJob is passed in so this file needs no imports.
export function metaForPath(pathname: string, findJob: (id: string) => JobForMeta | undefined): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (pageMeta[path]) return pageMeta[path];
  const job = path.match(/^\/apply\/growthwork\/([^/]+)(\/lamar)?$/);
  if (job) {
    const found = findJob(decodeURIComponent(job[1]));
    if (found) return job[2] ? jobApplyMeta(found) : jobMeta(found);
  }
  return notFoundMeta;
}

// The tags between <!-- seo:start --> and <!-- seo:end --> in index.html, for one page.
export function headTags(meta: PageMeta, path: string): string {
  const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const title = esc(fullTitle(meta));
  const description = esc(meta.description);
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const image = `${SITE_URL}${OG_IMAGE}`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex, nofollow" : "index, follow"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${SITE_NAME}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join("\n    ");
}
