const sections = [
  ["Pendahuluan", "Draf ini menjelaskan penggunaan data saat Anda masuk ke Growth Consulting Club (GCC) dan mengajukan diri untuk program GCC."],
  ["Informasi yang dikumpulkan", "Saat Anda masuk melalui Google, data akun meliputi identitas akun, nama, alamat email, dan foto profil jika tersedia. Saat mengajukan diri, Anda juga memberikan jawaban sesuai formulir program, misalnya kontak dan tautan portofolio."],
  ["Tujuan penggunaan informasi", "GCC menggunakan data akun untuk mengenali Anda, menampilkan profil, dan mengisi sebagian formulir. Jawaban yang Anda kirim terhubung ke akun agar Anda dapat melihat riwayat pengajuan."],
  ["Penyimpanan dan perlindungan data", "GCC menggunakan Supabase untuk menyimpan profil dan pengajuan. Aturan akses basis data membatasi pengguna agar hanya dapat membaca profil dan pengajuan miliknya. Peramban menyimpan sesi masuk. Keluar dari akun setelah menggunakan perangkat bersama."],
  ["Layanan pihak ketiga", "Google memverifikasi akun tanpa memberikan kata sandi Anda kepada GCC. Supabase mengelola sesi masuk dan basis data. Situs GCC menggunakan Vercel untuk penyajian halaman."],
  ["Hak dan pilihan pengguna", "Anda dapat mengunjungi halaman publik tanpa masuk, memperbarui nama melalui Profil, dan melihat pengajuan Anda. Hubungi pengelola untuk menanyakan koreksi atau penghapusan data."],
  ["Perubahan Kebijakan Privasi", "Selama peninjauan, isi draf ini dapat berubah. Periksa halaman ini untuk membaca versi yang tersedia."],
];

export default function PrivacyPage() {
  return (
    <main className="bg-paper px-5 py-12 text-forest md:py-20">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-6 md:p-12">
        <h1 className="type-h1">Kebijakan Privasi</h1>
        <p className="mt-5 rounded-xl bg-paper p-4 font-semibold">Draf untuk ditinjau pengelola GCC. Kebijakan ini belum disahkan.</p>
        {sections.map(([title, text]) => (
          <section key={title} className="mt-7">
            <h2 className="type-title">{title}</h2>
            <p className="mt-2 leading-7">{text}</p>
          </section>
        ))}
        <h2 className="type-title mt-7">Kontak GCC</h2>
        <a className="break-all text-teal-deep underline" href="mailto:consultanttogether@gmail.com">consultanttogether@gmail.com</a>
      </article>
    </main>
  );
}
