import { useParams } from "react-router";
import { logoGrowthCamp } from "../assets/brand";
import { BackLink, PageContainer } from "../components/content/blocks";
import { Polaroid } from "../components/program/sections";
import { LoginPrompt, RatingSummary, ReviewList, TextForm } from "../components/learn/community";
import { reviewsKey, usePosts, useViewer } from "../components/learn/store";
import { findBatch } from "../data/learn-community-content";
import NotFoundPage from "./NotFoundPage";

// Arsip satu batch GrowthCamp: materi, dokumentasi, dan rating & ulasan alumni (AC 1–5) — /learn/growthcamp/arsip/:batchId.
export default function GrowthCampArchivePage() {
  const batch = findBatch(useParams().batchId);
  if (!batch) return <NotFoundPage />;
  return <Archive key={batch.id} batchId={batch.id} />;
}

function Archive({ batchId }: { batchId: string }) {
  const batch = findBatch(batchId)!;
  const viewer = useViewer();
  const reviews = usePosts(reviewsKey(batch.id));
  return (
    <main className="tracking-[0.02em]">
      <div className="bg-[linear-gradient(to_bottom,#fbfefd,#cff3ea_45%,#b9eddf)]">
        <section aria-labelledby="archive-title" className="pb-8 pt-6 md:pb-14 md:pt-10">
          <PageContainer>
            <BackLink to="/learn#arsip">Kembali ke Learn</BackLink>
            <div className="mt-4 md:grid md:grid-cols-2 md:items-center md:gap-12">
              <div>
                <img src={logoGrowthCamp} alt="Logo GrowthCamp" className="h-auto w-14 md:w-[72px]" />
                <h1 id="archive-title" className="type-h1 mt-2 text-forest">Arsip {batch.name}</h1>
                <p className="type-body mt-3 text-forest">Materi, dokumentasi, dan ulasan alumni {batch.name}.</p>
              </div>
              <Polaroid wide src={batch.photo} alt={batch.photoAlt} caption={batch.photoCaption} size="md:max-w-[480px]" />
            </div>
          </PageContainer>
        </section>
      </div>

      <section aria-labelledby="archive-topics" className="py-10 md:py-16">
        <PageContainer>
          <h2 id="archive-topics" className="type-h2 text-forest">What We Learned</h2>
          <ol className="mt-4 md:grid md:grid-cols-2 md:gap-x-14">
            {batch.topics.map((topic, index) => (
              <li key={topic} className="border-t border-sage py-4 first:border-t-2 first:border-teal-deep md:[&:nth-child(2)]:border-t-2 md:[&:nth-child(2)]:border-teal-deep">
                <p className="text-[11px] font-bold uppercase text-forest">Bagian {String(index + 1).padStart(2, "0")}</p>
                <h3 className="type-h3 mt-2 text-forest">{topic}</h3>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      <section id="ulasan" aria-labelledby="archive-reviews" className="bg-[linear-gradient(to_bottom,#62d8ba,#a7e9d8_55%,#f3fcfa_90%)] py-10 md:py-16">
        <PageContainer>
          <h2 id="archive-reviews" className="type-h2 text-white">What Alumni Say</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-10">
            <div className="grid content-start gap-4">
              <RatingSummary posts={reviews.posts} />
              {viewer ? (
                <TextForm needsRating label="Ceritakan pengalamanmu" placeholder="Apa yang paling berguna? Apa yang bisa lebih baik?" submitLabel="Kirim ulasan"
                  onSubmit={(text, rating) => reviews.add({ authorId: viewer.id, name: viewer.name, text, rating })} />
              ) : <LoginPrompt>Mau kasih ulasan?</LoginPrompt>}
            </div>
            <div className="rounded-2xl bg-white p-4">
              <h3 className="text-[17px] font-bold text-forest">Ulasan terbaru dulu</h3>
              <ReviewList posts={reviews.posts} onReport={reviews.report} />
            </div>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
