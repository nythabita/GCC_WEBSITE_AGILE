export type NavChild = { label: string; path: string };
export type NavItem = { label: string; path: string; children?: NavChild[] };

// Site structure (latest Figma, NAVBAR drawers): Discover is the landing page (/) that introduces GCC;
// Learn, Apply and Grow are the stages of the journey. There is no separate Home page any more.
export const navigation: NavItem[] = [
  { label: "Discover", path: "/" },
  { label: "Learn", path: "/learn" },
  {
    label: "Apply",
    path: "/apply",
    children: [
      { label: "GrowthWork", path: "/apply/growthwork" },
      { label: "GrowthClient", path: "/apply/growthclient" },
    ],
  },
  { label: "Grow", path: "/grow" },
];

// Secondary links under the drawer CTAs. The Assessment page still exists (reached via "Temukan Jalurmu").
export const secondaryNavigation: NavChild[] = [
  { label: "About GCC", path: "/about" },
  { label: "Login", path: "/login" },
];

export const footerNavigation: NavChild[] = [
  { label: "Discover", path: "/" },
  { label: "Learn", path: "/learn" },
  { label: "Apply", path: "/apply" },
  { label: "Grow", path: "/grow" },
  { label: "About GCC", path: "/about" },
  { label: "Kebijakan Privasi", path: "/privacy-policy" },
];

// Indicator labels for pages outside the main menu. The program list (/programs) stays under "Apply";
// the Assessment page carries "Pilih Program" as in its Figma frame.
const sectionLabels: NavChild[] = [
  { label: "Privasi", path: "/privacy-policy" },
  ...navigation.filter((item) => item.path !== "/"),
  ...secondaryNavigation,
  { label: "Apply", path: "/programs" },
  { label: "Pilih Program", path: "/assessment" },
  { label: "Profil", path: "/profil" },
];

export function isPathActive(pathname: string, path: string) {
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

// Label shown beside the menu button on mobile. Unknown paths render Discover, so they read as Discover.
export function getSectionLabel(pathname: string) {
  return sectionLabels.find((item) => isPathActive(pathname, item.path))?.label ?? "Discover";
}
