import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check, Users } from "lucide-react";
import { aboutHero as aboutHeroPhoto, aboutPeople as aboutPeoplePhoto } from "../assets/about";
import { winnerKanarazukatsu, winnerValexa } from "../assets/home";
import { buttonStyles } from "../components/UI/button-styles";
import { aboutClosing, aboutHero, ourImpact, ourJourney, ourPeople, ourPurpose, ourValues, whoWeAre } from "../data/about-content";
import CountUp from "../components/motion/CountUp";
import { revealRef } from "../components/motion/reveal";

// About GCC (/about), from the Figma frame "GCC_About Revisi" (1. DISCOVER).
// The hero and "The People Behind GCC" use the same group photo, as in Figma. The achievement photos are
// the higher-resolution versions of the ones in the design.

const ink = "text-[#24272b]";

const valueStyles = {
  mint: { card: "bg-[#e8f8f3]", Icon: ArrowUpRight },
  sky: { card: "bg-[#edf3fc]", Icon: Users },
  sand: { card: "bg-[#f0e8d8]", Icon: Check },
} as const;

const achievementPhotos = {
  valexa: { src: winnerValexa, alt: "Valexa memegang piagam penghargaan Z Marketing Champion" },
  kanarazukatsu: { src: winnerKanarazukatsu, alt: "Tim KanarazuKatsu dengan penghargaan SxC 15th Grand Summit" },
} as const;

function Accent() {
  return <span aria-hidden="true" className="mb-[11px] block h-[5px] w-[38px] bg-[#f0d070]" />;
}

function Eyebrow({ children, tone = "text-crimson" }: { children: string; tone?: string }) {
  return <p className={`text-xs font-bold uppercase leading-tight tracking-normal ${tone}`}>{children}</p>;
}

function Title({ id, lines }: { id: string; lines: readonly string[] }) {
  return (
    <h2 id={id} className={`mt-4 font-display text-[31px] font-bold leading-[1.15] md:text-5xl ${ink}`}>
      {lines.map((line) => <span key={line} className="block">{line}</span>)}
    </h2>
  );
}

function Callout({ children }: { children: string }) {
  return <p className="mt-8 max-w-[342px] font-sub text-lg font-bold leading-[1.55] text-crimson md:max-w-3xl md:text-2xl">{children}</p>;
}

function Photo({ src, alt, aspect = "aspect-[332/175]", fit = "object-cover" }: { src: string; alt: string; aspect?: string; fit?: string }) {
  return (
    <div className="rounded-xl border border-[#ded8cc] bg-white p-[5px]">
      <img src={src} alt={alt} loading="lazy" decoding="async" className={`block ${aspect} w-full rounded-lg ${fit}`} />
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-brand-green">
      {/* Three faint concentric circles behind the copy, as in the design. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[80px] top-[310px] -translate-x-1/2 -translate-y-1/2">
        {[312, 232, 152].map((size) => (
          <span key={size} className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.07]" style={{ width: size, height: size }} />
        ))}
      </div>
      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-6 pb-12 pt-9 md:grid-cols-2 md:items-center md:gap-12 md:px-8 md:py-20">
        <div>
          <Eyebrow tone={ink}>{aboutHero.eyebrow}</Eyebrow>
          <h1 id="about-title" className="mt-4 font-display text-[37px] font-bold leading-[1.12] text-white md:text-[56px] md:leading-[1.1]">
            {aboutHero.title.map((line) => <span key={line} className="block">{line}</span>)}
            <span className="block text-[#181818]">{aboutHero.accent}</span>
          </h1>
          <p className={`mt-5 max-w-[342px] text-base leading-[1.56] md:max-w-xl md:text-lg ${ink}`}>{aboutHero.description}</p>
          <p className="mt-6 text-base font-bold leading-[1.56] text-white">
            {aboutHero.tagline}
            <span className="block text-[#212121]">{aboutHero.taglineAccent}</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#ded8cc] bg-white p-[5px]">
          <img src={aboutHeroPhoto} alt="Anggota GCC berfoto bersama di ruang kelas" className="block aspect-[332/175] w-full rounded-lg object-cover" />
        </div>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="mx-auto w-full max-w-7xl px-6 pt-9 md:px-8 md:pt-20">
      <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
      <Title id="who-title" lines={whoWeAre.title} />
      <div className="mt-6 flex max-w-[342px] flex-col gap-5 md:max-w-3xl">
        {whoWeAre.paragraphs.map((paragraph) => <p key={paragraph} className={`text-base leading-[1.56] md:text-lg ${ink}`}>{paragraph}</p>)}
      </div>
      <blockquote className="mt-10 max-w-[342px] border-l-[3px] border-crimson pl-[17px] md:max-w-2xl">
        <p className={`font-sub text-[22px] font-bold leading-[1.4] md:text-3xl ${ink}`}>{whoWeAre.quote}</p>
      </blockquote>
    </section>
  );
}

function Journey() {
  return (
    <section aria-labelledby="journey-title" className="mx-auto w-full max-w-7xl px-6 pb-[70px] pt-[98px] md:px-8 md:pt-24">
      <Accent />
      <Eyebrow>{ourJourney.eyebrow}</Eyebrow>
      <Title id="journey-title" lines={ourJourney.title} />
      <p className={`mt-6 max-w-[342px] text-base leading-[1.56] md:max-w-2xl md:text-lg ${ink}`}>{ourJourney.description}</p>
      <ol className="relative mt-8 flex flex-col gap-6 md:grid md:max-w-5xl md:grid-cols-3 md:gap-8">
        {ourJourney.milestones.map((item) => (
          <li key={item.year} className="relative pl-[54px] before:absolute before:left-[15px] before:top-0 before:h-[15.5px] before:w-px before:bg-[#ded8cc] after:absolute after:-bottom-6 after:left-[15px] after:top-[15.5px] after:w-px after:bg-[#ded8cc] first-of-type:before:hidden last:after:hidden md:pl-0 md:before:hidden md:after:hidden">
            <span aria-hidden="true" className="absolute left-[10px] top-[10px] z-10 size-[11px] rounded-full bg-teal-active md:static md:mb-3 md:block" />
            <p className="font-sub text-[25px] font-bold leading-tight text-crimson">{item.year}</p>
            <h3 className={`mt-3 font-sub text-[19px] font-bold leading-[1.35] ${ink}`}>{item.title}</h3>
            <p className={`mt-3 text-[15px] leading-[1.6] ${ink}`}>{item.description}</p>
          </li>
        ))}
      </ol>
      <Callout>{ourJourney.closing}</Callout>
    </section>
  );
}

function Purpose() {
  return (
    <section aria-labelledby="purpose-title" className="bg-[#f8f4ea]">
      <div className="mx-auto w-full max-w-7xl px-6 pb-[70px] pt-9 md:px-8 md:py-20">
        <Eyebrow>{ourPurpose.eyebrow}</Eyebrow>
        <Title id="purpose-title" lines={ourPurpose.title} />
        <div className="mt-[38px] md:grid md:grid-cols-2 md:gap-12">
          <div ref={revealRef} className="rounded-xl border border-brand-green bg-paper-soft px-5 pb-8 pt-[18px] md:self-start md:px-8">
            <p className={`text-sm font-bold ${ink}`}>{ourPurpose.visionLabel}</p>
            <p className={`mt-4 font-sub text-[23px] font-bold leading-[1.43] md:text-3xl ${ink}`}>{ourPurpose.vision}</p>
          </div>
          <div>
            <h3 className={`mt-[54px] font-sub text-[22px] font-bold md:mt-0 ${ink}`}>{ourPurpose.missionTitle}</h3>
            <p className={`mt-4 text-base leading-[1.56] ${ink}`}>{ourPurpose.missionIntro}</p>
            <ol className="mt-[30px] flex flex-col">
              {ourPurpose.missions.map((mission, index) => (
                <li key={mission.title} className={`grid grid-cols-[42px_1fr] pb-5 ${index > 0 ? "border-t border-[#ded8cc] pt-5" : ""}`}>
                  <span className={`pt-1 text-sm font-bold ${ink}`}>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h4 className={`font-sub text-lg font-bold leading-[1.35] ${ink}`}>{mission.title}</h4>
                    <p className={`mt-2 text-[15px] leading-[1.6] ${ink}`}>{mission.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section aria-labelledby="values-title" className="mx-auto w-full max-w-7xl px-6 pt-5 md:px-8 md:pt-20">
      <Accent />
      <Eyebrow>{ourValues.eyebrow}</Eyebrow>
      <Title id="values-title" lines={ourValues.title} />
      <p className={`mt-6 max-w-[342px] text-base leading-[1.56] md:max-w-2xl md:text-lg ${ink}`}>{ourValues.description}</p>
      <ul className="mt-[30px] flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6">
        {ourValues.values.map((value) => {
          const { card, Icon } = valueStyles[value.tone];
          return (
            <li ref={revealRef} key={value.title} className={`rounded-xl px-[18px] pb-6 pt-[22px] md:px-6 ${card}`}>
              <div className="flex items-center gap-[26px]">
                <Icon size={22} strokeWidth={2.1} aria-hidden="true" className="text-brand-green" />
                <h3 className={`font-sub text-lg font-bold uppercase ${ink}`}>{value.title}</h3>
              </div>
              <p className={`mt-3 text-[15px] leading-[1.6] ${ink}`}>{value.description}</p>
            </li>
          );
        })}
      </ul>
      <Callout>{ourValues.closing}</Callout>
    </section>
  );
}

function Impact() {
  const { mentorship, team } = ourImpact;
  return (
    <section aria-labelledby="impact-title" className="mx-auto w-full max-w-7xl px-6 pt-[86px] md:px-8 md:pt-24">
      <Eyebrow>{ourImpact.eyebrow}</Eyebrow>
      <Title id="impact-title" lines={ourImpact.title} />
      <p className={`mt-6 max-w-[342px] text-base leading-[1.56] md:max-w-2xl md:text-lg ${ink}`}>{ourImpact.description}</p>

      <div className="md:mt-12 md:grid md:grid-cols-2 md:gap-12">
        <div>
          <h3 className={`mt-10 font-sub text-[22px] font-bold md:mt-0 ${ink}`}>{mentorship.title}</h3>
          <p className={`mt-4 text-sm font-bold ${ink}`}>{mentorship.year}</p>
          <ul className="mt-3 flex flex-col gap-3">
            {mentorship.stats.map((stat) => (
              <li ref={revealRef} key={stat.label} className="grid min-h-20 grid-cols-[104px_1fr] items-center rounded-xl bg-white px-5">
                <span className="font-sub text-[34px] font-bold text-azure"><CountUp value={stat.value} /></span>
                <span className={`text-base font-bold ${ink}`}>{stat.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] leading-[1.55] text-[#42474b]">{mentorship.note}</p>
        </div>
        <div>
          <h3 className={`mt-10 font-sub text-[22px] font-bold md:mt-0 ${ink}`}>{team.title}</h3>
          <p className={`mt-4 text-sm font-bold ${ink}`}>{team.year}</p>
          <p className={`mt-3 text-base leading-[1.56] ${ink}`}>{team.description}</p>
          <ul className="mt-6 flex flex-col gap-3">
            {team.stats.map((stat) => (
              <li ref={revealRef} key={stat.label} className="grid min-h-[90px] grid-cols-[88px_1fr] items-center rounded-xl bg-[#e8f8f3] px-[18px]">
                <span className="font-sub text-4xl font-bold text-azure"><CountUp value={stat.value} /></span>
                <span className={`text-[15px] font-bold ${ink}`}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className={`mt-14 max-w-[300px] font-sub text-[22px] font-bold leading-[1.3] md:max-w-none md:text-3xl ${ink}`}>{ourImpact.achievementsTitle}</h3>
      <ul className="mt-6 flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-8">
        {ourImpact.achievements.map((item) => (
          <li ref={revealRef} key={item.title}>
            <Photo {...achievementPhotos[item.photo]} aspect="aspect-[4/3] md:aspect-[16/9]" fit="object-contain" />
            <h4 className={`mt-6 font-sub text-[22px] font-bold ${ink}`}>{item.title}</h4>
            <p className={`mt-3 text-base leading-[1.56] ${ink}`}>{item.description}</p>
          </li>
        ))}
      </ul>
      <Callout>{ourImpact.closing}</Callout>
    </section>
  );
}

function People() {
  return (
    <section aria-labelledby="people-title" className="mx-auto w-full max-w-7xl px-6 pb-[100px] pt-[96px] md:px-8 md:pt-24">
      <Accent />
      <Eyebrow>{ourPeople.eyebrow}</Eyebrow>
      <Title id="people-title" lines={ourPeople.title} />
      <p className={`mt-6 max-w-[342px] text-base leading-[1.56] md:max-w-2xl md:text-lg ${ink}`}>{ourPeople.description}</p>
      <div className="mt-6 md:grid md:grid-cols-[7fr_5fr] md:items-start md:gap-12">
        <div className="md:sticky md:top-28">
          <Photo src={aboutPeoplePhoto} alt="Anggota tim GCC berfoto bersama" aspect="aspect-[3/2]" />
        </div>
        <ul className="mt-10 flex flex-col md:mt-0">
          {ourPeople.divisions.map((division, index) => (
            <li key={division.title} className={`pb-5 ${index > 0 ? "border-t border-[#ded8cc] pt-5" : ""}`}>
              <h3 className={`font-sub text-[19px] font-bold ${ink}`}>{division.title}</h3>
              <p className={`mt-2 text-[15px] leading-[1.6] ${ink}`}>{division.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <Callout>{ourPeople.closing}</Callout>
    </section>
  );
}

function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-[#f0d070]">
      <div className="mx-auto w-full max-w-7xl px-6 pb-[70px] pt-11 md:px-8 md:py-20">
        <Eyebrow tone={ink}>{aboutClosing.eyebrow}</Eyebrow>
        <Title id="closing-title" lines={aboutClosing.title} />
        <p className={`mt-6 max-w-[342px] text-base leading-[1.56] md:max-w-2xl md:text-lg ${ink}`}>{aboutClosing.description}</p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row md:gap-4">
          <Link to={aboutClosing.actions[0].to} className={buttonStyles({ variant: "rose", size: "lg", fullWidth: true, className: "min-h-[52px] !border-crimson !bg-crimson text-[15px] font-bold hover:!border-crimson-hover hover:!bg-crimson-hover md:w-auto" })}>
            {aboutClosing.actions[0].label}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to={aboutClosing.actions[1].to} className={buttonStyles({ variant: "white", size: "lg", fullWidth: true, className: `min-h-[52px] !border-brand-green text-[15px] font-bold md:w-auto ${ink}` })}>
            {aboutClosing.actions[1].label}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-white">
      <Hero />
      <WhoWeAre />
      <Journey />
      <Purpose />
      <Values />
      <Impact />
      <People />
      <Closing />
    </main>
  );
}
