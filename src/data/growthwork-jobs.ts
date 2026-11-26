// GrowthWork project marketplace, from "3. PAGE APPLY (GROWTHWORK)" in Figma.
// PLACEHOLDER DATA: the design shows five listing cards and one detail ("Konsultan Marine"). The rest
// follow the same pattern so the 10-per-page pagination can be seen working. Replace with real
// listings once the backend provides them.

export type GrowthWorkJob = {
  id: string;
  company: string;
  industry: string;
  role: string;
  workMode: string;
  focus: string;
  pay: string;
  title: string;
  type: string;
  meta: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const JOBS_PER_PAGE = 10;

type Seed = Pick<GrowthWorkJob, "id" | "industry" | "role" | "focus" | "pay" | "title"> & { sector: string };

// Listing seeds: the first five match the Figma cards in order.
const seeds: Seed[] = [
  { id: "konsultan-marine", industry: "Pelayaran (Petikemas)", role: "Finance Analyst", focus: "Due Diligence", pay: "Rp3 juta - Rp7 juta", title: "Konsultan Marine", sector: "marine" },
  { id: "project-analyst-oil-gas", industry: "Oil & Gas", role: "Project Analyst", focus: "Feasibility Study", pay: "Rp3 juta - Rp7 juta", title: "Project Analyst Oil & Gas", sector: "minyak dan gas" },
  { id: "consultant-pendidikan", industry: "Pendidikan", role: "Consultant", focus: "Annual Report", pay: "Rp500rb - Rp1,5 juta", title: "Konsultan Pendidikan", sector: "pendidikan" },
  { id: "finance-analyst-fnb", industry: "F&B", role: "Finance Analyst", focus: "Feasibility Study", pay: "Rp1 juta - Rp4 juta", title: "Finance Analyst F&B", sector: "makanan dan minuman" },
  { id: "erp-analyst-fnb", industry: "F&B", role: "ERP Analyst", focus: "Optimization", pay: "Rp3 juta - Rp7 juta", title: "ERP Analyst F&B", sector: "makanan dan minuman" },
  { id: "market-research-retail", industry: "Retail", role: "Market Research Analyst", focus: "Market Sizing", pay: "Rp1 juta - Rp3 juta", title: "Market Research Analyst Retail", sector: "retail" },
  { id: "business-analyst-logistik", industry: "Logistik", role: "Business Analyst", focus: "Process Mapping", pay: "Rp2 juta - Rp5 juta", title: "Business Analyst Logistik", sector: "logistik" },
  { id: "strategy-analyst-fintech", industry: "Fintech", role: "Strategy Analyst", focus: "Go-to-Market", pay: "Rp3 juta - Rp6 juta", title: "Strategy Analyst Fintech", sector: "teknologi finansial" },
  { id: "operations-analyst-manufaktur", industry: "Manufaktur", role: "Operations Analyst", focus: "Optimization", pay: "Rp2 juta - Rp5 juta", title: "Operations Analyst Manufaktur", sector: "manufaktur" },
  { id: "consultant-kesehatan", industry: "Kesehatan", role: "Consultant", focus: "Annual Report", pay: "Rp1 juta - Rp3 juta", title: "Konsultan Kesehatan", sector: "kesehatan" },
  { id: "finance-analyst-properti", industry: "Properti", role: "Finance Analyst", focus: "Due Diligence", pay: "Rp3 juta - Rp7 juta", title: "Finance Analyst Properti", sector: "properti" },
  { id: "project-analyst-energi", industry: "Energi Terbarukan", role: "Project Analyst", focus: "Feasibility Study", pay: "Rp3 juta - Rp6 juta", title: "Project Analyst Energi Terbarukan", sector: "energi terbarukan" },
  { id: "marketing-analyst-fnb", industry: "F&B", role: "Marketing Analyst", focus: "Customer Research", pay: "Rp1 juta - Rp3 juta", title: "Marketing Analyst F&B", sector: "makanan dan minuman" },
  { id: "data-analyst-ecommerce", industry: "E-commerce", role: "Data Analyst", focus: "Dashboard", pay: "Rp2 juta - Rp5 juta", title: "Data Analyst E-commerce", sector: "e-commerce" },
  { id: "consultant-pariwisata", industry: "Pariwisata", role: "Consultant", focus: "Business Plan", pay: "Rp1 juta - Rp4 juta", title: "Konsultan Pariwisata", sector: "pariwisata" },
  { id: "erp-analyst-logistik", industry: "Logistik", role: "ERP Analyst", focus: "Optimization", pay: "Rp3 juta - Rp7 juta", title: "ERP Analyst Logistik", sector: "logistik" },
  { id: "strategy-analyst-agribisnis", industry: "Agribisnis", role: "Strategy Analyst", focus: "Market Entry", pay: "Rp2 juta - Rp4 juta", title: "Strategy Analyst Agribisnis", sector: "agribisnis" },
  { id: "business-analyst-pendidikan", industry: "Pendidikan", role: "Business Analyst", focus: "Process Mapping", pay: "Rp500rb - Rp1,5 juta", title: "Business Analyst Pendidikan", sector: "pendidikan" },
  { id: "finance-analyst-oil-gas", industry: "Oil & Gas", role: "Finance Analyst", focus: "Due Diligence", pay: "Rp3 juta - Rp7 juta", title: "Finance Analyst Oil & Gas", sector: "minyak dan gas" },
  { id: "operations-analyst-retail", industry: "Retail", role: "Operations Analyst", focus: "Optimization", pay: "Rp1 juta - Rp4 juta", title: "Operations Analyst Retail", sector: "retail" },
  { id: "consultant-koperasi", industry: "Koperasi", role: "Consultant", focus: "Annual Report", pay: "Rp500rb - Rp1,5 juta", title: "Konsultan Koperasi", sector: "koperasi" },
  { id: "project-analyst-konstruksi", industry: "Konstruksi", role: "Project Analyst", focus: "Feasibility Study", pay: "Rp3 juta - Rp6 juta", title: "Project Analyst Konstruksi", sector: "konstruksi" },
];

// Detail copy for "Konsultan Marine" is from the Figma detail frame; the others reuse its structure.
function detailFor(seed: Seed): Pick<GrowthWorkJob, "description" | "responsibilities" | "requirements"> {
  if (seed.id === "konsultan-marine") {
    return {
      description: "Bantu klien menyelesaikan proyek di sektor marine, mulai dari analisis kebutuhan sampai rekomendasi akhir. Kamu kerja berbasis proyek bareng tim GrowthWork.",
      responsibilities: [
        "Analisis kebutuhan proyek klien di sektor marine",
        "Susun rekomendasi teknis dan laporan proyek",
        "Koordinasi dengan tim dan klien selama proyek berjalan",
        "Memastikan proyek selesai sesuai target dan standar",
      ],
      requirements: [
        "Min. S1 bidang terkait (teknik perkapalan/kelautan diutamakan)",
        "Pengalaman min. 1 tahun di proyek sejenis",
        "Bisa kerja mandiri maupun tim",
        "Bersedia kerja berbasis proyek",
      ],
    };
  }
  return {
    description: `Bantu klien menyelesaikan proyek ${seed.focus.toLowerCase()} di sektor ${seed.sector}, mulai dari analisis kebutuhan sampai rekomendasi akhir. Kamu kerja berbasis proyek bareng tim GrowthWork.`,
    responsibilities: [
      `Analisis kebutuhan proyek klien di sektor ${seed.sector}`,
      "Susun rekomendasi dan laporan proyek",
      "Koordinasi dengan tim dan klien selama proyek berjalan",
      "Memastikan proyek selesai sesuai target dan standar",
    ],
    requirements: [
      "Mahasiswa atau lulusan bidang terkait",
      "Pernah mengikuti GrowthCamp atau pembelajaran consulting sejenis",
      "Bisa kerja mandiri maupun tim",
      "Bersedia kerja berbasis proyek",
    ],
  };
}

export const growthWorkJobs: GrowthWorkJob[] = seeds.map(({ sector, ...seed }) => ({
  ...seed,
  company: "Confidential Company",
  workMode: "WFH",
  type: "GrowthWork · Proyek Konsultan",
  meta: "Remote / Hybrid   ·   Durasi 3–6 bulan",
  ...detailFor({ ...seed, sector }),
}));

export const jobIndustries = [...new Set(growthWorkJobs.map((job) => job.industry))].sort((a, b) => a.localeCompare(b, "id"));
export const jobCategories = [...new Set(growthWorkJobs.map((job) => job.role))].sort((a, b) => a.localeCompare(b, "id"));

export function findJob(id: string | undefined) {
  return growthWorkJobs.find((job) => job.id === id);
}

export const growthWorkCopy = {
  back: { label: "Kembali ke Program", to: "/programs" },
  lead: "Cari proyek konsultan lebih mudah pakai",
  name: "GrowthWork",
  searchPlaceholder: "Masukkan kata kunci",
  industryPlaceholder: "Industri",
  categoryPlaceholder: "Cari kategori",
  perPageNote: `Menampilkan ${JOBS_PER_PAGE} loker per halaman`,
  emptyState: "Belum ada loker yang cocok. Coba kata kunci atau filter lain.",
  badge: "Berbasis proyek",
  sections: { description: "Deskripsi Pekerjaan", responsibilities: "Tanggung Jawab", requirements: "Persyaratan" },
  applyCta: "Lamar Sekarang",
  form: {
    intro: "Lengkapi data di bawah untuk lamar loker ini.",
    cv: { label: "Unggah CV", button: "Pilih file CV", hint: "Format PDF, maks. 5 MB" },
    name: { label: "Nama Lengkap" },
    birth: { label: "Tempat, Tanggal Lahir", placeholder: "Contoh: Bandung, 17 Agustus 2003" },
    experience: { label: "Pengalaman Kerja", placeholder: "Ceritakan singkat pengalaman kerja kamu" },
    submit: "Kirim Lamaran",
  },
  done: {
    back: "Kembali ke GrowthWork",
    eyebrow: "Pendaftaran & Kesiapan Proyek",
    title: "Jawaban dikirim",
    description: "Tunggu email konfirmasi dari tim GCC",
    primary: { label: "Kembali ke GrowthWork", to: "/apply/growthwork" },
    secondary: { label: "Jelajahi Apply", to: "/apply" },
  },
};
