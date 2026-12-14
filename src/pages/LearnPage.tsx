import { Link } from "react-router";
import { logoGrowthCamp } from "../assets/brand";
import { ArrowLink, PageContainer } from "../components/content/blocks";
import { BerryClosing, FaqSection, LabeledList, Note, Polaroid, SectionHead } from "../components/program/sections";
import { AlumniRating, ArchiveSection, FreeClassSection } from "../components/learn/sections";
import { campClosing, campFaq, campInside } from "../data/growthcamp-content";
import { featuredGrowthCamp as camp } from "../data/learn-content";

// /learn — program Learn saat ini hanya GrowthCamp, jadi halaman ini sekaligus halaman GrowthCamp: kenalan, coba
// kelas gratis, gambaran materi, info batch berikutnya, arsip batch beserta ulasan alumni, lalu FAQ.
// Isi penting dari /learn/growthcamp (gambaran materi, FAQ) dipindah ke sini (Des 2026).
export default function LearnPage() {
  return (
    <main className="tracking-[0.02em]">
      <div className="bg-[linear-gradient(to_bottom,#fbfefd,#cff3ea_40%,#b9eddf)]">
        <section aria-labelledby="learn-title" className="pb-10 pt-6 md:pb-16 md:pt-12">
          <PageContainer>
            <div className="md:grid md:grid-cols-2 md:items-center md:gap-12">
              <div>
                <img src={logoGrowthCamp} alt="Logo GrowthCamp" className="h-auto w-14 md:w-[72px]" />
                <p className="mt-2 font-brand text-[26px] leading-none tracking-normal text-berry md:text-4xl">{camp.name}</p>
                <h1 id="learn-title" className="type-h2 mt-4 text-forest">
                  {camp.tagline.map((line) => <span key={line} className="block">{line}</span>)}
                </h1>
                <p className="type-body mt-3 text-forest md:max-w-xl">{camp.description}</p>
                <AlumniRating className="mt-4" />
                <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
                  <ArrowLink to={camp.cta.to} variant="berry" className="md:w-auto">{camp.cta.label}</ArrowLink>
                  <Link to="#kelas-gratis" className="btn-glow inline-flex min-h-13 items-center justify-center rounded-lg border border-forest/30 bg-white/60 px-6 text-[15px] font-semibold text-teal-deep hover:border-forest hover:bg-white">
                    Coba kelas gratis dulu
                  </Link>
                </div>
              </div>
              <Polaroid wide size="md:max-w-[480px]" src={camp.photo.src} alt={camp.photo.alt} caption={camp.photo.caption} />
            </div>
          </PageContainer>
        </section>
      </div>

      <FreeClassSection />

      <section aria-labelledby="learn-inside" className="bg-white py-10 md:py-16">
        <PageContainer>
          <SectionHead id="learn-inside" eyebrow={campInside.eyebrow} title={campInside.title} description={campInside.description} />
          <div className="mt-8"><LabeledList dividers label="Bagian" items={campInside.parts} /></div>
        </PageContainer>
      </section>

      <section id="batch-berikutnya" aria-labelledby="learn-next" className="bg-mint-wash py-10 md:py-16">
        <PageContainer>
          <h2 id="learn-next" className="type-h2 text-forest">Next GrowthCamp</h2>
          <dl className="mt-5 grid gap-3 md:grid-cols-2 md:gap-4">
            {camp.facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-white p-4 md:p-5">
                <dt className="type-body font-semibold text-forest">{fact.label}</dt>
                <dd className="type-body mt-1 text-forest/80">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink to={camp.cta.to} variant="berry" className="mt-8 md:w-auto">{camp.cta.label}</ArrowLink>
          <Note className="mt-4">{camp.note}</Note>
        </PageContainer>
      </section>

      <ArchiveSection />

      <FaqSection
        id="learn-faq"
        eyebrow=""
        centered
        title="Good to Know"
        items={campFaq}
        label="Pertanyaan umum GrowthCamp"
        aside={<BerryClosing inline id="learn-closing" title={campClosing.title} description={campClosing.description} cta={campClosing.cta} />}
      />
    </main>
  );
}
