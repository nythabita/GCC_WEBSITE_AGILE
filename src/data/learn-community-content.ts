import { growthcampSession, growthcampSession3 } from "../assets/program";

// Kelas gratis, live chat, komentar, dan arsip GrowthCamp di halaman Learn (user story rating & ulasan, WG-23).
// TODO(konten): isi `youtubeId`, periode, dan topik tiap batch dengan data asli sebelum merge.
// TODO(backend): ulasan, chat, dan komentar masih disimpan di browser (components/learn/store.ts).
// Tabel Supabase + RLS perlu persetujuan Naya dulu (CONTRIBUTING bagian 5).

export const freeClass = {
  title: "Problem Solving ala Konsultan: Issue Tree",
  mentor: "Mentor GrowthCamp",
  // ID video YouTube, misalnya "dQw4w9WgXcQ". Kosong = pakai video simulasi (data/free-class-sim.ts).
  youtubeId: "",
};

export type ArchiveBatch = {
  id: string;
  name: string;
  period: string;
  photo: string;
  photoAlt: string;
  photoCaption: string;
  topics: string[];
};

export const archiveBatches: ArchiveBatch[] = [
  {
    id: "growthcamp-2026",
    name: "GrowthCamp 2026",
    period: "2026",
    photo: growthcampSession3,
    photoAlt: "Peserta GrowthCamp berfoto bersama di ruang kelas",
    photoCaption: "Sesi kelas GrowthCamp",
    topics: ["Think Like a Consultant", "Turn Insights into Solutions", "Take on a Business Case", "Present Your Recommendations"],
  },
  {
    id: "growthcamp-2025",
    name: "GrowthCamp 2025",
    period: "2025",
    photo: growthcampSession,
    photoAlt: "Peserta GrowthCamp mengikuti sesi daring",
    photoCaption: "Onboarding GrowthCamp 2025",
    topics: ["Think Like a Consultant", "Turn Insights into Solutions", "Take on a Business Case", "Present Your Recommendations"],
  },
];

export const findBatch = (id: string | undefined) => archiveBatches.find((batch) => batch.id === id);

// AC 4: contoh tampilan saat belum ada ulasan. Selalu diberi label "Contoh" dan tidak dicampur dengan ulasan asli:
// rating di hero Learn memakai contoh ini (berlabel) hanya selama belum ada satu pun ulasan asli.
export const sampleReviews = [
  { id: "contoh-1", name: "Nama peserta", rating: 5, text: "Contoh: materinya runtut dan mentornya responsif waktu sesi tanya jawab.", createdAt: "2026-04-20T10:00:00" },
  { id: "contoh-2", name: "Nama peserta", rating: 4, text: "Contoh: studi kasusnya relevan, tapi durasi sesinya terasa singkat.", createdAt: "2026-04-18T10:00:00" },
  { id: "contoh-3", name: "Nama peserta", rating: 4, text: "Contoh: latihan presentasinya membantu, semoga ada sesi review tambahan.", createdAt: "2026-04-15T10:00:00" },
];
