import type { FaqItem } from "../components/content/blocks";
import type { TitleLines } from "../components/program/sections";
import { learnWorkshopPhoto } from "../assets/learn";

// Learn page copy from the "2. PAGE LEARN" Figma export (frame 1); design extract lives in docs/design/learn.

export const featuredGrowthCamp = {
  name: "GrowthCamp",
  tagline: ["Learn the Fundamentals.", "Practice with Purpose."],
  description: "Bootcamp untuk mahasiswa yang ingin membangun fondasi consulting dan problem solving sebelum mengeksplorasi pengalaman proyek.",
  photo: { src: learnWorkshopPhoto, alt: "Peserta workshop GrowthCamp berfoto bersama di ruang kelas", caption: "Workshop GrowthCamp" },
  facts: [
    { label: "Untuk mahasiswa", value: "Yang ingin membangun fondasi consulting." },
    { label: "Fokus awal", value: "Motivasi, minat belajar, dan komitmen waktu." },
  ],
  overviewTitle: "Gambaran pembelajaran",
  overview: ["Think Like a Consultant", "Turn Insights into Solutions", "Take on a Business Case", "Present Your Recommendations"],
  cta: { label: "Daftar GrowthCamp", to: "/learn/growthcamp/form" },
  note: "Jadwal dan ketentuan ditampilkan setelah terkonfirmasi.",
};

// TODO(review): Figma shows only the first answer in full; the other two answers are drafted from the page's own wording.
export const learnFaq = {
  title: "Good to Know",
  items: [
    { question: "Apakah harus punya pengalaman consulting?", answer: "GrowthCamp ditujukan untuk membangun fondasi. Periksa persyaratan pada halaman detail program." },
    { question: "Apakah setelah belajar langsung mendapat proyek?", answer: "Tidak otomatis. Partisipasi proyek mengikuti proses tinjauan kesiapan oleh GCC setelah tahap belajar." },
    { question: "Di mana saya melihat jadwal dan ketentuan?", answer: "Jadwal dan ketentuan ditampilkan pada halaman detail program setelah terkonfirmasi." },
  ] satisfies FaqItem[],
};

export const learnClosing = {
  title: ["Find Your", "Starting Point"] as TitleLines,
  description: "Pilih jalur sesuai kebutuhan dan kesiapanmu saat ini.",
  cta: { label: "Temukan Jalurmu", to: "/assessment" },
};
