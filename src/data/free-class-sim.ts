// Kelas gratis versi simulasi (dari prototipe Des 2026): slide animasi + pertanyaan mentor + replay live chat.
// Dipakai selama `freeClass.youtubeId` kosong. Semua isi di sini contoh, bukan rekaman kelas asli.

export const simDuration = 750; // detik (12:30)
export const simMentor = { name: "Dimas Pratama", initials: "DP", role: "Mentor GrowthCamp" };

// [mulai detik, judul, keterangan]
export const simChapters: { t: number; title: string; note: string }[] = [
  { t: 0, title: "Pembuka", note: "Kenalan dan tujuan kelas" },
  { t: 90, title: "Apa itu issue tree", note: "Memecah masalah besar jadi bagian kecil" },
  { t: 260, title: "Studi kasus", note: "Penjualan kedai kopi turun 20%" },
  { t: 480, title: "Prinsip MECE", note: "Tidak tumpang tindih, tidak ada yang terlewat" },
  { t: 650, title: "Latihan", note: "Coba bikin issue tree versi kamu" },
];

// Pertanyaan selipan mentor, tampil sebagai teks di bawah video.
export const simQuestions: { from: number; to: number; text: string }[] = [
  { from: 14, to: 50, text: "Absen dulu ya, dari kampus mana saja?" },
  { from: 178, to: 215, text: "Ada yang pernah dengar gap analysis?" },
  { from: 380, to: 410, text: "Biar cabangnya nggak overlap, pakai prinsip apa?" },
  { from: 606, to: 645, text: "Slide-nya nanti saya bagikan di grup ya." },
];

export const simChat: { t: number; name: string; text: string; mentor?: boolean }[] = [
  { t: 18, name: "Nadia R.", text: "Absen ya Kak, Nadia hadir dari Bandung" },
  { t: 21, name: "Gilang P.", text: "Hadir Kak, dari Unpad" },
  { t: 24, name: "Tasya M.", text: "Absen, Kak. Tasya dari Jogja" },
  { t: 27, name: "Rio A.", text: "Hadir Kak, semangat kelasnya!" },
  { t: 31, name: "Salsa N.", text: "Salsa hadir dari Surabaya, Kak" },
  { t: 36, name: "Kevin T.", text: "Baru pertama kali ikut kelas GCC nih, salam kenal semua" },
  { t: 44, name: "Dimas Pratama", text: "Halo semua, terima kasih sudah bergabung ya", mentor: true },
  { t: 52, name: "Bima S.", text: "Hadir Kak, maaf agak telat" },
  { t: 118, name: "Dewi K.", text: "Oh, mirip mind map tapi lebih terstruktur ya, Kak" },
  { t: 150, name: "Alya P.", text: "Izin mencatat, Kak" },
  { t: 188, name: "Fajar M.", text: "Kak, bedanya issue tree dengan gap analysis apa ya?" },
  { t: 192, name: "Salsa N.", text: "Pernah dengar Kak, di mata kuliah manajemen strategik" },
  { t: 197, name: "Gilang P.", text: "Gap analysis itu membandingkan kondisi sekarang dengan target, kan Kak?" },
  { t: 205, name: "Dimas Pratama", text: "Betul. Gap analysis mengukur jaraknya, issue tree membedah kenapa jarak itu ada", mentor: true },
  { t: 214, name: "Rio A.", text: "Oke Kak, sekarang lebih paham" },
  { t: 232, name: "Tasya M.", text: "Kak, boleh diulang bagian pertanyaan kunci tadi?" },
  { t: 235, name: "Nadia R.", text: "Iya Kak, saya juga sempat ketinggalan" },
  { t: 241, name: "Dimas Pratama", text: "Boleh, saya ulang sebentar ya", mentor: true },
  { t: 288, name: "Kevin T.", text: "Kasusnya mirip kedai kopi dekat kampus saya" },
  { t: 300, name: "Bima S.", text: "Relate sekali kasusnya, Kak" },
  { t: 334, name: "Dewi K.", text: "Jumlah pembeli dikali belanja per pembeli. Sederhana tapi jelas" },
  { t: 392, name: "Rio A.", text: "Pakai prinsip MECE, Kak" },
  { t: 394, name: "Alya P.", text: "MECE, Kak!" },
  { t: 396, name: "Gilang P.", text: "Mutually exclusive, collectively exhaustive" },
  { t: 402, name: "Salsa N.", text: "MECE ya Kak, biar tidak ada yang overlap" },
  { t: 408, name: "Dimas Pratama", text: "Tepat sekali, ternyata sudah banyak yang tahu", mentor: true },
  { t: 520, name: "Nadia R.", text: "Ini yang sering terlewat waktu mengerjakan tugas kelompok" },
  { t: 560, name: "Fajar M.", text: "Setuju, biasanya pembagiannya jadi tumpang tindih" },
  { t: 598, name: "Tasya M.", text: "Kak, apakah PPT-nya nanti akan dibagikan?" },
  { t: 601, name: "Kevin T.", text: "Izin bertanya juga Kak, materinya bisa diunduh di mana?" },
  { t: 603, name: "Bima S.", text: "Ikut menunggu PPT-nya, Kak" },
  { t: 640, name: "Alya P.", text: "Terima kasih, Kak" },
  { t: 668, name: "Fajar M.", text: "Saya coba latihan dengan kasus penjualan tiket konser yang turun" },
  { t: 700, name: "Salsa N.", text: "Kelasnya seru dan mudah dipahami" },
  { t: 722, name: "Gilang P.", text: "Kak, kapan kelas berikutnya diadakan?" },
  { t: 735, name: "Nadia R.", text: "Terima kasih banyak, Kak Dimas!" },
];
