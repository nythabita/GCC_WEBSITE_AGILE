import { BookOpen, MessageSquareText, Target } from "lucide-react";
import { Link } from "react-router";
import { logoGrowthCamp } from "../assets/brand";
import { ArrowLink, Eyebrow, PageContainer } from "../components/content/blocks";
import { BerryClosing, CardStack, CheckList, FaqSection, Note, Polaroid, SectionHead, Timeline } from "../components/program/sections";
import { competencies, featuredGrowthCamp as camp, learnClosing, learnFaq, learnHero as hero, learningToPractice as practice } from "../data/learn-content";

const competencyIcons = [
  <BookOpen key="book" size={22} aria-hidden="true" className="text-brand-blue" />,
  <Target key="target" size={22} aria-hidden="true" className="text-teal-deep" />,
  <MessageSquareText key="chat" size={22} aria-hidden="true" className="text-brand-blue" />,
];

// "2. PAGE LEARN" (frame 1) — /learn.
export default function LearnPage() {
  return (
    <main className="tracking-[0.02em]">
      <div className="bg-[linear-gradient(to_bottom,#fbfefd,#cff3ea_40%,#b9eddf)]">
        <section aria-labelledby="learn-title" className="pb-0 pt-10 md:pt-16">
          <PageContainer>
            <div className="md:grid md:grid-cols-2 md:items-center md:gap-12">
              <div>
                <Eyebrow>{hero.eyebrow}</Eyebrow>
                <h1 id="learn-title" className="mt-4 font-display font-bold italic tracking-normal text-forest">
                  <span className="block text-[31px] leading-[1.25] md:text-4xl">{hero.title[0]}</span>
                  <span className="block text-[43px] leading-[1.1] md:text-[56px]">{hero.title[1]}</span>
                </h1>
                <p className="-mr-5 mt-2 text-base font-semibold leading-6 text-forest md:mr-0 md:text-lg">{hero.description}</p>
                <div className="mt-7 flex flex-col md:flex-row md:items-center md:gap-4">
                  <ArrowLink to={hero.cta.to} variant="berry" className="md:w-auto">{hero.cta.label}</ArrowLink>
                  {/* Text link on mobile (Figma); outlined button from md so it sits next to the main one with room. */}
                  <Link
                    to={hero.secondary.to}
                    className="mt-4 inline-block self-center text-sm font-semibold text-teal-deep underline underline-offset-4 md:mt-0 md:inline-flex md:min-h-13 md:items-center md:self-auto md:rounded-lg md:border md:border-forest/30 md:bg-white/60 md:px-6 md:text-[15px] md:no-underline md:transition-colors md:duration-150 md:hover:border-forest md:hover:bg-white"
                  >
                    {hero.secondary.label}
                  </Link>
                </div>
              </div>
              <Polaroid wide size="md:max-w-[380px]" src={hero.photo.src} alt={hero.photo.alt} caption={hero.photo.caption} />
            </div>
          </PageContainer>
        </section>

        <section aria-labelledby="learn-skills" className="pb-12 pt-10 md:pb-20 md:pt-24">
          <PageContainer>
            <SectionHead id="learn-skills" title={competencies.title} description={competencies.description} />
            <CardStack small items={competencies.items} icons={competencyIcons} className="mt-8" />
          </PageContainer>
        </section>
      </div>

      {/* Mobile keeps the Figma order (name + logo, description, photo, facts, overview, button).
          From md the same blocks are placed into two columns: text on the left, logo and photo on the right. */}
      <section aria-labelledby="learn-camp" className="bg-white pb-2 pt-[76px] md:py-24">
        <PageContainer>
          <div className="md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
            <div className="flex items-start justify-between gap-3 md:contents">
              <div className="min-w-0 md:col-start-1 md:row-start-1">
                <h2 id="learn-camp" className="font-brand text-[30px] leading-none tracking-normal text-berry md:text-5xl">{camp.name}</h2>
                <p className="mt-5 font-display text-[22px] font-bold leading-[1.3] tracking-normal text-forest md:mt-6 md:text-3xl">
                  {camp.tagline.map((line) => <span key={line} className="block">{line}</span>)}
                </p>
              </div>
              <span className="flex h-[30px] shrink-0 items-center md:contents">
                <img src={logoGrowthCamp} alt="" aria-hidden="true" className="h-auto w-[84px] shrink-0 md:col-start-2 md:row-start-1 md:w-[150px] md:justify-self-end" />
              </span>
            </div>
            <p className="-mr-2.5 mt-6 text-base font-bold leading-6 text-forest md:col-start-1 md:row-start-2 md:mr-0 md:max-w-xl md:text-lg md:leading-7">{camp.description}</p>
            <div className="md:col-start-2 md:row-span-4 md:row-start-2 md:self-center">
              <Polaroid wide lazy size="md:max-w-[520px]" frame="bg-[#fbf6ee]" src={camp.photo.src} alt={camp.photo.alt} caption={camp.photo.caption} />
            </div>
            <dl className="mt-6 flex flex-col gap-3 md:col-start-1 md:row-start-3 md:mt-8 md:grid md:grid-cols-2 md:gap-4">
              {camp.facts.map((fact) => (
                <div key={fact.label} className="md:rounded-2xl md:bg-mint-pale md:p-5">
                  <dt className="text-base font-semibold text-forest">{fact.label}</dt>
                  <dd className="-mr-3 mt-1 text-base font-semibold leading-6 text-forest/80 md:mr-0">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="md:col-start-1 md:row-start-4 md:mt-8">
              <h3 className="mt-6 text-[18px] font-semibold leading-6 text-forest md:mt-0 md:text-xl">{camp.overviewTitle}</h3>
              <CheckList items={camp.overview} className="mt-6 !gap-[46px] md:mt-5 md:grid md:grid-cols-2 md:!gap-x-8 md:!gap-y-4" />
            </div>
            <div className="md:col-start-1 md:row-start-5 md:mt-8">
              <ArrowLink to={camp.cta.to} variant="berry" className="mt-8 md:mt-0 md:w-auto">{camp.cta.label}</ArrowLink>
              <Note className="mt-5">{camp.note}</Note>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Soft wave from the white camp section into a mint wash, instead of a flat stripe. */}
      <div aria-hidden="true" className="bg-[#b9eddf] leading-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-10 w-full fill-white md:h-16">
          <path d="M0 0H1440V30C1100 90 800 90 560 52 330 16 140 6 0 46Z" />
        </svg>
      </div>
      <section aria-labelledby="learn-practice" className="bg-[linear-gradient(to_bottom,#b9eddf,#e7f8f2_30%,#ffffff_60%)] pb-8 pt-10 md:py-24">
        <PageContainer>
          <SectionHead id="learn-practice" title={practice.title} description={practice.description} />
          <div className="mt-8"><Timeline bright horizontalOnDesktop steps={practice.steps} /></div>
          <ArrowLink to={practice.cta.to} variant="outline" className="mt-8 md:w-auto">{practice.cta.label}</ArrowLink>
        </PageContainer>
      </section>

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
