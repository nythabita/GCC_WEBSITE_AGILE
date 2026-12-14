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
  cta: { label: "Daftar GrowthCamp", to: "/learn/growthcamp/form" },
  note: "Jadwal dan ketentuan ditampilkan setelah terkonfirmasi.",
};
