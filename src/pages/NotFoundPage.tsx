import { ArrowLink, PageContainer } from "../components/content/blocks";

// Any path the app does not know. On Vercel the server also answers it with status 404 (vercel.json).
export default function NotFoundPage() {
  return (
    <main className="bg-[linear-gradient(to_bottom,#fbfefd,#cff3ea)] py-20 md:py-28">
      <PageContainer>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-deep">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold italic text-forest md:text-5xl">Halaman tidak ditemukan</h1>
        <p className="mt-4 max-w-xl text-base text-forest md:text-lg">
          Halaman yang Anda cari tidak ada atau sudah dipindahkan. Coba mulai dari beranda atau lihat program GCC.
        </p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <ArrowLink to="/" variant="berry" fullWidth={false}>Ke Beranda</ArrowLink>
          <ArrowLink to="/programs" variant="outline" fullWidth={false}>Lihat Program</ArrowLink>
        </div>
      </PageContainer>
    </main>
  );
}
