// Copy from the Figma frames "GCC_Discover Revisi" (the landing page, /) and "Pilih Program — Mobile"
// (the Assessment page) in section 1. DISCOVER.

export const discoverHero = {
  title: ["Think Structurally.", "Solve Strategically.", "Grow Together."],
  description:
    "Belajar memahami masalah bisnis, menyusun analisis, dan merancang solusi. Kembangkan kemampuan consulting melalui pembelajaran, latihan kasus, dan kolaborasi bersama GCC.",
  actions: [
    { label: "Jelajahi Program", to: "/programs" },
    { label: "About GCC", to: "/about" },
  ],
};

export const whyGrow = {
  title: "Where Young Minds Grow.",
  items: [
    { icon: "structure", title: "Think with Structure", description: "Belajar mengurai masalah, memahami informasi, dan menyusun pendekatan yang lebih sistematis." },
    { icon: "doing", title: "Learn by Doing", description: "Asah kemampuan melalui pembelajaran terarah, latihan business case, dan penerapan problem-solving." },
    { icon: "people", title: "Grow with People", description: "Bertukar perspektif, mendapatkan feedback, dan berkembang bersama komunitas dengan minat yang sama." },
  ] as const,
};

export const findYourWay = {
  title: "Find Your Way to Grow.",
  lead: "Mulai dari kebutuhanmu saat ini.",
  description:
    "Bangun fondasi lewat GrowthCamp, asah kemampuan melalui GrowthWork, atau kenali rencana kolaborasi bisnis yang dikembangkan lewat GrowthClient.",
};

export type DiscoverProgram = {
  slug: "growthcamp" | "growthwork" | "growthclient";
  name: string;
  status?: string;
  tagline: string[];
  paragraphs: string[];
  tags: string[];
  cta: { label: string; to: string };
};

export const discoverPrograms: DiscoverProgram[] = [
  {
    slug: "growthcamp",
    name: "GrowthCamp",
    tagline: ["Build Your Consulting", "Foundation."],
    paragraphs: [
      "Bootcamp yang membantu peserta membangun fondasi consulting melalui pembelajaran terstruktur, latihan business case, dan pengembangan kemampuan analytical thinking serta problem-solving.",
    ],
    tags: ["Structured Learning", "Business Case Practice", "Consulting Fundamentals"],
    cta: { label: "Lihat Detail GrowthCamp", to: "/learn/growthcamp" },
  },
  {
    slug: "growthwork",
    name: "GrowthWork",
    tagline: ["Develop Your Skills.", "Strengthen Your Readiness."],
    paragraphs: [
      "Rangkaian aktivitas pengembangan kapabilitas melalui training, mentoring, dan latihan kasus untuk membantu peserta memperdalam kemampuan analitis serta kesiapan menghadapi tantangan consulting.",
      "GrowthWork mencakup kegiatan pengembangan internal GCC dan kesempatan pembelajaran eksternal yang diselenggarakan sesuai kebutuhan program.",
    ],
    tags: ["Skills Development", "Mentoring & Case Practice", "Continuous Learning"],
    cta: { label: "Lihat Detail GrowthWork", to: "/apply/growthwork" },
  },
  {
    slug: "growthclient",
    name: "GrowthClient",
    status: "In Development",
    tagline: ["Connecting Business", "Challenges with Fresh", "Perspectives."],
    paragraphs: [
      "Inisiatif GCC yang sedang dikembangkan untuk membuka ruang diskusi dan potensi kolaborasi antara kebutuhan bisnis dengan pengembangan kemampuan problem-solving.",
      "GrowthClient dipersiapkan sebagai ruang untuk mengeksplorasi tantangan bisnis dan kemungkinan kolaborasi yang relevan.",
    ],
    tags: ["Business Challenges", "Collaboration", "Practical Exposure"],
    cta: { label: "Kenali GrowthClient", to: "/apply/growthclient" },
  },
];

export const discoverMentors = {
  title: ["Learn from Those", "Who've Been There."],
  subtitle: "Meet Our GrowthCamp Mentors",
  items: [
    {
      name: "Akmal Faqih Imani",
      role: "GrowthCamp Mentor",
      position: "AI Consultant at Multinational Firm",
      bio: "Memiliki pengalaman dalam berbagai consulting projects, mentoring, dan kompetisi bisnis, dengan perspektif yang menghubungkan analisis, strategi, serta penerapan solusi.",
      highlights: ["YLI Wave 17 Awardee & Project Lead", "20+ Consulting Project Experiences"],
    },
    {
      name: "Kevin Chandrico Ulaan",
      role: "GrowthCamp Mentor",
      position: "Team Lead at PT LAPI ITB",
      bio: "Memiliki pengalaman lintas bidang consulting, finance, dan marketing, serta pengalaman kompetisi business case yang relevan dengan pengembangan kemampuan problem-solving.",
      highlights: ["Former Finance Consultant at NANNO", "HSBC National Business Case Competition 2024 Finalist"],
    },
  ],
};

export const discoverJourney = {
  title: "Your Growth Journey.",
  description:
    "Setiap kemampuan dibangun melalui proses. GCC mendorong perjalanan pengembangan yang dimulai dari fondasi, diperkuat melalui latihan, dan diarahkan menuju peluang penerapan yang lebih luas.",
  steps: [
    { number: "01", title: "Learn", description: "Bangun fondasi analytical thinking dan structured problem-solving melalui pembelajaran yang terarah.", tone: "white" },
    { number: "02", title: "Develop", description: "Kembangkan kemampuan melalui latihan kasus, feedback, mentoring, dan evaluasi berkelanjutan.", tone: "azure" },
    { number: "03", title: "Explore", description: "Kenali peluang kompetisi, kolaborasi, dan pengalaman praktis yang sesuai dengan kesiapan yang telah dibangun.", tone: "rose" },
  ] as const,
  cta: { label: "Explore GrowthCamp", to: "/learn/growthcamp" },
};

export const discoverImpact = {
  title: ["Growth Beyond the", "Classroom."],
  description:
    "Perjalanan GCC dibangun melalui pembelajaran, kolaborasi, dan keberanian mencoba tantangan baru. Setiap proses menjadi bagian dari pengembangan kemampuan dan pengalaman komunitas.",
  trackRecordTitle: "Track Record GCC",
  stats: [
    { value: "50+", label: "Community Members" },
    { value: "23", label: "Management Team" },
    { value: "8", label: "Z Marketing Champion Delegates" },
    { value: "3", label: "SxC Grand Summit Teams" },
  ],
  practiceTitle: "Putting Learning into Practice.",
  practiceDescription:
    "Delegasi GCC telah berpartisipasi dan mencatat pencapaian dalam kompetisi marketing dan business case, termasuk Z Marketing Champion dan SxC 15th Grand Summit.",
  storyLink: { label: "See Our Story", to: "/about" },
};

export const assessmentHero = {
  badge: "Find Your Path",
  title: ["Find Your", "Starting Point"],
  description: "Pilih pernyataan yang paling sesuai dengan tujuanmu saat ini.",
};

export const assessmentOptions = [
  { number: "01", question: ["Want to learn?"], link: { label: "Jelajahi GrowthCamp", to: "/learn/growthcamp" }, tone: "berry" },
  { number: "02", question: ["Want to participate in", "real Projects?"], link: { label: "Jelajahi GrowthWork", to: "/apply/growthwork" }, tone: "white" },
  { number: "03", question: ["Want to solve business", "challenges?"], link: { label: "Jelajahi GrowthClient", to: "/apply/growthclient" }, tone: "green" },
] as const;

export const assessmentAllPrograms = { label: "Lihat semua program GCC", to: "/programs" };
