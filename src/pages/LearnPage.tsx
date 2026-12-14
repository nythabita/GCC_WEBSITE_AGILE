import { Link } from "react-router";
import { logoGrowthCamp } from "../assets/brand";
import { ArrowLink, PageContainer } from "../components/content/blocks";
import { BerryClosing, FaqSection, Note, Polaroid, SectionHead } from "../components/program/sections";
import { AlumniRating, ArchiveSection, FreeClassSection } from "../components/learn/sections";
import { campClosing, campFaq, campInside } from "../data/growthcamp-content";
import { featuredGrowthCamp as camp, nextBatch } from "../data/learn-content";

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
                  <ArrowLink to={camp.cta.to} variant="berry" arrow="circle" className="md:w-auto">{camp.cta.label}</ArrowLink>
                  <Link to="#kelas-gratis" className="btn-glow inline-flex min-h-13 items-center justify-center rounded-lg border border-forest/30 bg-white/60 px-6 text-[15px] font-semibold text-teal-deep hover:border-forest hover:bg-white">
                    Coba kelas gratis dulu
                  </Link>
                </div>
              </div>
              <Polaroid wide size="md:max-w-[480px]" src={camp.photo.src} alt={camp.photo.alt} caption={camp.photo.caption} />
            </div>
            <dl aria-label={`Jadwal ${nextBatch.name}`} className="mt-7 rounded-2xl bg-white/75 px-[18px] py-1.5 md:mt-10 md:grid md:grid-cols-4 md:gap-6 md:px-6 md:py-4">
              {nextBatch.schedule.slice(0, 4).map((item) => (
                <div key={item.label} className="flex justify-between gap-3 border-t border-sage py-2.5 text-sm first:border-t-0 md:block md:border-t-0 md:py-0">
                  <dt className="font-semibold text-forest/75">{item.label}</dt>
                  <dd className="text-right font-bold text-forest md:mt-1 md:text-left md:text-base">{item.value}</dd>
                </div>
              ))}
            </dl>
          </PageContainer>
        </section>
      </div>

      <FreeClassSection />

      <section aria-labelledby="learn-inside" className="bg-white py-10 md:py-16">
        <PageContainer>
          <SectionHead id="learn-inside" eyebrow={campInside.eyebrow} title={campInside.title} description={campInside.description} />
          <ol className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
            {campInside.parts.map((part, index) => (
              <li key={part.title} className="rounded-2xl border border-sage bg-mint-wash/60 p-4 md:p-5">
                <p className="font-ui text-xs font-bold uppercase tracking-wide text-teal-deep">Bagian {String(index + 1).padStart(2, "0")}</p>
                <h3 className="type-title mt-1.5 text-forest">{part.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-forest/80">{part.text}</p>
                {part.extra && <p className="mt-2 text-sm leading-6 text-forest"><b className="font-semibold">{part.extra.label}:</b> {part.extra.text}</p>}
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      <section id="batch-berikutnya" aria-labelledby="learn-next" className="bg-mint-wash py-10 md:py-16">
        <PageContainer>
          <h2 id="learn-next" className="type-h2 text-forest">Next GrowthCamp</h2>
          <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {nextBatch.schedule.slice(1).map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-white p-4 md:p-5">
                <dt className="text-sm font-semibold text-forest/75">{fact.label}</dt>
                <dd className="mt-1 font-bold text-forest md:text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-3 grid gap-3 md:grid-cols-2 md:gap-4">
            {camp.facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-white p-4 md:p-5">
                <dt className="type-body font-semibold text-forest">{fact.label}</dt>
                <dd className="type-body mt-1 text-forest/80">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink to={camp.cta.to} variant="berry" arrow="circle" className="mt-8 md:w-auto">{camp.cta.label}</ArrowLink>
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
