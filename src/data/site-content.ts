import {
  heroFirstMeetSmall,
  heroInternalTrainingSmall,
  heroPitchingDaySmall,
} from "../assets/home";
import { logoGrowthCamp, logoGrowthClient, logoGrowthWork } from "../assets/brand";

// Shared static content: the Discover hero collage, the program cards on /programs
// (latest card design from the former homepage frame), and the achievement photos used on About.

export const heroPhotos = [
  { src: heroPitchingDaySmall, alt: "Peserta GrowthCamp Pitching Day berfoto bersama" },
  { src: heroFirstMeetSmall, alt: "Peserta GrowthCamp 2025 First Meet di dalam ruangan" },
  { src: heroInternalTrainingSmall, alt: "Tim GrowthWork dalam Internal Training" },
];

export const heroCaptions = ["GrowthCamp Pitching Day", "GrowthCamp 2025 First Meet", "GrowthWork Internal Training"];

export type Program = {
  slug: string;
  name: string;
  href: string;
  cta: string;
  // Yellow badge above the list ("What will you learn?" etc.).
  badge: string;
  // GrowthClient is grey to set the business (UMKM) side apart from the student programs.
  tone: "green" | "grey";
  // mobileWidth: smaller logo with extra padding below md.
  logo: { src: string; alt: string; width: number; mobileWidth?: number };
  benefits: string[];
};

export const programs: Program[] = [
  {
    slug: "growthcamp",
    name: "GrowthCamp",
    href: "/learn/growthcamp",
    cta: "Explore GrowthCamp",
    badge: "What will you learn?",
    tone: "green",
    logo: { src: logoGrowthCamp, alt: "Logo GrowthCamp", width: 100, mobileWidth: 80 },
    benefits: [
      "Memahami permasalahan bisnis dan mengidentifikasi akar penyebabnya.",
      "Menyusun analisis menggunakan framework consulting.",
      "Mengolah hasil analisis menjadi rekomendasi strategis yang tepat.",
      "Mengembangkan solusi melalui studi kasus dan sesi mentoring.",
      "Mempresentasikan rekomendasi dalam sesi pitching akhir.",
    ],
  },
  {
    slug: "growthwork",
    name: "GrowthWork",
    href: "/apply/growthwork",
    cta: "Explore GrowthWork",
    badge: "What will you do?",
    tone: "green",
    logo: { src: logoGrowthWork, alt: "Logo GrowthWork", width: 102 },
    benefits: [
      "Kesempatan menerapkan keterampilan consulting pada persoalan bisnis nyata.",
      "Penilaian kesiapan sebagai dasar pertimbangan keterlibatan proyek.",
      "Pengalaman memahami kebutuhan dan konteks bisnis.",
      "Pengalaman berkolaborasi dalam analisis serta penyusunan rekomendasi.",
      "Latihan mengomunikasikan temuan dan mempertanggungjawabkan hasil analisis.",
    ],
  },
  {
    slug: "growthclient",
    name: "GrowthClient",
    href: "/apply/growthclient",
    cta: "Explore GrowthClient",
    badge: "For Business",
    tone: "grey",
    logo: { src: logoGrowthClient, alt: "Logo GrowthClient", width: 60 },
    benefits: [
      "Ruang untuk menyampaikan kebutuhan dan tantangan bisnis UMKM.",
      "Pembahasan untuk memperjelas persoalan yang perlu dianalisis.",
      "Kesepakatan ruang lingkup dan hasil kerja sebelum proyek dimulai.",
      "Rekomendasi yang sesuai dengan kebutuhan dan kondisi usaha.",
      "Prioritas perbaikan sebagai bahan pertimbangan pengambilan keputusan.",
    ],
  },
];


export const community = {
  eyebrow: "Hear From Our",
  title: "Community",
  testimonials: [
    { emoji: "😎", text: "Dari mentoring ini, aku dapet insight yang nggak pernah aku temuin di kelas.", tilt: -1.6 },
    { emoji: "🧑🏻‍🦱", text: "Mentor gue ngebantu banget pas lagi bingung ambil arah. Nggak cuma ngasih saran, tapi juga bikin gue mikir.", tilt: 1.7 },
    { emoji: "👩‍💻", text: "Tiap sesi mentoring tuh berasa kayak ngobrol sama kakak sendiri. Nyaman, tapi tetap ngasih insight.", tilt: -1.65 },
  ],
};
