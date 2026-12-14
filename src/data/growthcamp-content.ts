import type { LabeledItem, TitleLines } from "../components/program/sections";

// Isi GrowthCamp yang dipakai halaman /learn (gambaran materi, FAQ, penutup). Halaman /learn/growthcamp lama
// sudah dialihkan ke /learn, jadi bagian lain dari ekspor Figma-nya dihapus.
const formTo = "/learn/growthcamp/form";

export const campInside = {
  eyebrow: "Gambaran materi",
  title: "Inside GrowthCamp",
  description: "Empat bagian pembelajaran, dari memahami masalah hingga memaparkan rekomendasi.",
  parts: [
    { title: "Think Like a Consultant", text: "Kenali cara berpikir consulting, konteks bisnis, dan pertanyaan yang perlu dijawab.", extra: { label: "Fokus latihan", text: "Memecah masalah dan menyusun pertanyaan analisis." } },
    { title: "Turn Insights into Solutions", text: "Hubungkan informasi dan temuan untuk menyusun pilihan solusi yang relevan.", extra: { label: "Fokus latihan", text: "Mengembangkan alternatif solusi beserta alasannya." } },
    { title: "Take on a Real Business Case", text: "Gunakan studi kasus untuk melatih penerapan konsep dan analisis bisnis.", extra: { label: "Fokus latihan", text: "Menganalisis kasus pembelajaran dan merumuskan rekomendasi." } },
    { title: "Present and Defend Your Recommendations", text: "Latih alur presentasi serta alasan yang mendukung rekomendasimu.", extra: { label: "Fokus latihan", text: "Memaparkan rekomendasi dan menjawab pertanyaan." } },
  ] as LabeledItem[],
};

// TODO(review): Figma shows only the first answer in full; the other three answers are drafted from the page's own wording.
export const campFaq = [
  { question: "Apakah harus punya pengalaman consulting?", answer: "GrowthCamp berfokus pada fondasi. Sampaikan gambaran kemampuan awalmu dan periksa persyaratan peserta saat ketentuan program diumumkan." },
  { question: "Apakah langsung mendapat proyek setelah GrowthCamp?", answer: "Belum ada ketentuan yang diumumkan. GrowthCamp berfokus pada pembelajaran; pengalaman proyek tersedia melalui jalur lain di halaman Apply." },
  { question: "Kapan jadwal dan biaya diumumkan?", answer: "Jadwal, durasi, dan biaya belum diumumkan. Detail akan diperbarui setelah dikonfirmasi oleh GCC." },
  { question: "Apa yang perlu disiapkan untuk mendaftar?", answer: "Nama, kontak, informasi pendidikan, tujuan belajar, dan gambaran komitmen waktumu." },
];

export const campClosing = {
  title: ["Ready to Build", "Your Foundation?"] as TitleLines,
  description: "Mulai dengan menceritakan minat dan tujuan belajarmu.",
  cta: { label: "Daftar GrowthCamp", to: formTo },
};
