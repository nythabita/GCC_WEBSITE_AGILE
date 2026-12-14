import { Link } from "react-router";
import { PageContainer } from "../content/blocks";
import CtaLink from "../UI/cta-link";
import { archiveBatches, sampleReviews } from "../../data/learn-community-content";
import { Stars } from "./community";
import FreeClass from "./FreeClass";
import { formatAverage, ratingStats, readReviews, visible } from "./store";

// Bagian baru halaman Learn: ringkasan rating alumni, kelas gratis, dan arsip GrowthCamp.

// AC 1: rata-rata bintang + jumlah ulasan dari semua batch. Ulasan tersembunyi tidak dihitung.
// Selama belum ada ulasan asli, tampil rating dari ulasan contoh dengan label "Contoh" (AC 4).
export function AlumniRating({ className = "" }: { className?: string }) {
  const real = ratingStats(archiveBatches.flatMap((batch) => visible(readReviews(batch.id))));
  const sample = !real.count;
  const { count, average } = sample ? ratingStats(sampleReviews) : real;
  return (
    <div className={className}>
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-forest">
        <span className="font-display text-[26px] font-bold italic leading-none tracking-normal">{formatAverage(average)}</span>
        <Stars value={average} />
        <span>dari {count} ulasan {sample ? "contoh" : "alumni"}</span>
      </p>
      <Link to="#arsip" className="mt-1.5 inline-block text-sm font-semibold text-teal-deep underline underline-offset-[3px]">Baca ulasan alumni</Link>
    </div>
  );
}

export function FreeClassSection() {
  return (
    <section id="kelas-gratis" aria-labelledby="learn-free-class" className="bg-white py-10 md:py-16">
      <PageContainer>
        <h2 id="learn-free-class" className="type-h2 text-forest">Try a Free Class</h2>
        <FreeClass />
      </PageContainer>
    </section>
  );
}

export function ArchiveSection() {
  return (
    <section id="arsip" aria-labelledby="learn-archive" className="bg-[linear-gradient(to_bottom,#b9eddf,#e7f8f2_40%,#ffffff_85%)] py-10 md:py-16">
      <PageContainer>
        <h2 id="learn-archive" className="type-h2 text-forest">Past GrowthCamps</h2>
        <p className="type-body mt-3 text-forest/80">Materi, dokumentasi, dan ulasan alumni dari tiap batch sebelumnya.</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-6">
          {archiveBatches.map((batch) => {
            const { count, average } = ratingStats(visible(readReviews(batch.id)));
            return (
              <li key={batch.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <img src={batch.photo} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover" />
                <div className="flex flex-1 flex-col gap-1.5 p-4">
                  <h3 className="type-h3 text-forest">{batch.name}</h3>
                  <p className="text-sm font-semibold text-forest">
                    {count ? <><Stars value={average} /> <b>{formatAverage(average)}</b> <span className="text-forest/70">({count} ulasan)</span></> : <span className="text-forest/70">Belum ada ulasan</span>}
                  </p>
                  <CtaLink to={`/learn/growthcamp/arsip/${batch.id}`} variant="outline" size="sm" className="mt-3 self-start text-sm">Lihat batch ini</CtaLink>
                </div>
              </li>
            );
          })}
        </ul>
      </PageContainer>
    </section>
  );
}
