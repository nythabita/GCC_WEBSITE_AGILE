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
  cta: { label: "Daftar GrowthCamp 2027", to: "/learn/growthcamp/form" },
  note: "Jadwal bisa berubah. Info resminya diumumkan oleh GCC.",
};

// TODO(review): tanggal, format, dan kuota di bawah masih sementara (dari prototipe). Ganti setelah dikonfirmasi GCC.
export const nextBatch = {
  name: "GrowthCamp 2027",
  schedule: [
    { label: "Batch berikutnya", value: "GrowthCamp 2027" },
    { label: "Pendaftaran tutup", value: "10 Jan 2027" },
    { label: "Mulai", value: "Feb 2027" },
    { label: "Format", value: "6 minggu, online" },
    { label: "Kuota", value: "40 peserta" },
  ],
};
