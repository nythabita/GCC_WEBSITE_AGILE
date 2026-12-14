import { Link } from "react-router";
import { logoGrowthCamp } from "../assets/brand";
import { ArrowLink, PageContainer } from "../components/content/blocks";
import { BerryClosing, CheckList, FaqSection, Note, Polaroid } from "../components/program/sections";
import { AlumniRating, ArchiveSection, FreeClassSection } from "../components/learn/sections";
import { featuredGrowthCamp as camp, learnClosing, learnFaq } from "../data/learn-content";

// /learn — satu halaman untuk GrowthCamp: kenalan, coba kelas gratis, info batch berikutnya, lalu arsip batch
// sebelumnya beserta ulasan alumni. Urutan ini mengikuti prototipe yang dibahas tim (Des 2026).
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
          <h3 className="type-title mt-8 text-forest">{camp.overviewTitle}</h3>
          <CheckList items={camp.overview} className="mt-4 !gap-4 md:grid md:grid-cols-2 md:!gap-x-8" />
          <ArrowLink to={camp.cta.to} variant="berry" className="mt-8 md:w-auto">{camp.cta.label}</ArrowLink>
          <Note className="mt-4">{camp.note}</Note>
        </PageContainer>
      </section>

      <ArchiveSection />

      <FaqSection
        id="learn-faq"
        eyebrow=""
        centered
        title={learnFaq.title}
        items={learnFaq.items}
        label="Pertanyaan umum Learn"
        aside={<BerryClosing inline id="learn-closing" title={learnClosing.title} description={learnClosing.description} cta={learnClosing.cta} />}
      />
    </main>
  );
}
