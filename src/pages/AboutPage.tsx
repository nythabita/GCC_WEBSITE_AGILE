import { ArrowUpRight, Check, Users } from "lucide-react";
import {
  divisionCurriculum, divisionExecution, divisionExternal, divisionHumanCapital, divisionMarketing, divisionProduct,
  growthcamp2026, heroGroup, peoplePlayful, trophy, whoPresenter,
  winnerGoogleCalendarFc, winnerKanarazukatsu, winnerValexa,
} from "../assets/about";
import { starA, starB } from "../assets/home";
import CtaLink from "../components/UI/cta-link";
import CountUp from "../components/motion/CountUp";
import { revealRef } from "../components/motion/reveal";
import { aboutClosing, aboutHero, ourImpact, ourJourney, ourPeople, ourPurpose, ourValues, ourWinners, whoWeAre } from "../data/about-content";
import CtaArrow from "../components/UI/cta-arrow";

// About GCC (/about), from the mobile design "GCC_About Revisi" (Dec 2026). Below md the layout follows
// the design; from md up each section gets a wider desktop arrangement of the same content.

const ink = "text-[#24272b]";
const container = "mx-auto w-full max-w-7xl px-6 md:px-10";
const sectionTitle = ink;

const valueStyles = {
  green: { card: "bg-brand-green text-white", Icon: ArrowUpRight },
  rose: { card: "bg-rose text-white", Icon: Users },
  sun: { card: "bg-sun text-[#24272b]", Icon: Check },
} as const;

const winnerPhotos = {
  valexa: winnerValexa,
  kanarazukatsu: winnerKanarazukatsu,
  googleCalendarFc: winnerGoogleCalendarFc,
} as const;

const divisionPhotos = {
  humanCapital: divisionHumanCapital,
  curriculum: divisionCurriculum,
  marketing: divisionMarketing,
  external: divisionExternal,
  product: divisionProduct,
  execution: divisionExecution,
} as const;

function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => <span key={line} className="block">{line}</span>);
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={`pointer-events-none absolute drop-shadow-[0_0_18px_rgba(255,231,153,0.9)] ${className}`}>
      <defs>
        <linearGradient id="sparkle-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#ffd25a" />
        </linearGradient>
      </defs>
      <path d="M50 0C54 30 70 46 100 50C70 54 54 70 50 100C46 70 30 54 0 50C30 46 46 30 50 0Z" fill="url(#sparkle-fill)" />
    </svg>
  );
}

// Rose frame with a hand-torn edge (SVG turbulence), behind the GrowthCamp 2026 photo.
function RoughFrame() {
  return (
    <>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id="rough-edge">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </svg>
      <span aria-hidden="true" className="absolute inset-0 bg-rose [filter:url(#rough-edge)]" />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="about-title" className="bg-brand-green">
      <div className={`${container} pb-16 pt-10 md:pb-20 md:pt-20`}>
        <div className="md:grid md:grid-cols-[5fr_6fr] md:items-center md:gap-14">
          <div>
            <h1 id="about-title" className="type-h1 text-white">
              <Lines lines={aboutHero.title} />
              <span className="block text-black">{aboutHero.accent}</span>
            </h1>
            <p className="mt-8 type-body text-white md:max-w-lg">{aboutHero.description}</p>
          </div>
          <div className="mt-8 rounded-[20px] border border-[#e6e1d6] bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:mt-0 md:p-4">
            <img src={heroGroup} alt="Anggota GCC berfoto bersama di sebuah kafe" className="block aspect-[16/9] w-full rounded-xl object-cover" />
          </div>
        </div>
        <p className="mt-10 text-center font-display text-xl font-bold italic leading-[1.3] text-white md:mt-16 md:text-[32px]">
          {aboutHero.tagline}
          <span className="block text-black md:inline md:pl-3">{aboutHero.taglineAccent}</span>
        </p>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="overflow-hidden bg-white">
      <div className={`${container} pt-12 md:pt-24`}>
        <h2 id="who-title" className={`type-h2 ${ink}`}>{whoWeAre.title}</h2>
        <p className={`mt-2 font-body text-base font-semibold md:text-xl ${ink}`}>{whoWeAre.subtitle}</p>

        <div className="-mr-6 mt-4 grid grid-cols-[58fr_42fr] items-end gap-2 md:mr-0 md:mt-8 md:grid-cols-[7fr_5fr] md:items-center md:gap-10">
          <div className="relative z-10 rounded-[20px] border border-brand-green bg-white px-3 pb-3 pt-5 shadow-[0_8px_24px_-12px_rgba(25,62,52,0.35)] md:rounded-[28px] md:px-10 md:pb-10 md:pt-12">
            <span aria-hidden="true" className="absolute -top-5 left-3 font-display text-[64px] font-bold leading-none text-rose md:-top-9 md:left-8 md:text-[110px]">&ldquo;</span>
            <p className={`text-[13px] leading-[1.5] md:text-lg md:leading-[1.6] ${ink}`}>{whoWeAre.paragraph}</p>
          </div>
          {/* Mobile: the photo is as tall as the text box and sits partly behind it; md+: its own column. */}
          <div className="relative self-stretch md:mx-auto md:w-full md:max-w-[340px] md:self-auto">
            {/* Arch backdrop with a dotted ring and a small accent circle, so the cut-out photo doesn't float on plain white. */}
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-[82%] w-[92%] -translate-x-1/2 rounded-t-full bg-linear-to-b from-brand-green to-teal-deep md:h-[78%] md:w-[88%]" />
            <span aria-hidden="true" className="absolute left-[2%] top-[8%] size-12 rounded-full border-2 border-dotted border-teal-deep md:size-20" />
            <span aria-hidden="true" className="absolute right-0 top-[22%] size-4 rounded-full bg-rose md:size-6" />
            <img
              src={whoPresenter}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 md:relative md:left-auto md:h-auto md:w-[86%] md:translate-x-0 md:mx-auto"
            />
          </div>
        </div>

        <blockquote className="relative mt-10 border-l-4 border-crimson py-1 pl-5 md:mt-12 md:max-w-3xl md:pl-8">
          <p className={`font-sub text-[22px] font-bold leading-[1.4] md:text-4xl md:leading-[1.3] ${ink}`}>{whoWeAre.quote}</p>
        </blockquote>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section aria-labelledby="journey-title" className="bg-white">
      <div className={`${container} pb-16 pt-16 md:pb-24 md:pt-32`}>
        <h2 id="journey-title" className={`type-h2 text-center ${sectionTitle}`}><Lines lines={ourJourney.title} /></h2>

        <div className="mt-10 md:mt-16 md:grid md:grid-cols-2 md:items-center md:gap-16">
          <ol className="flex flex-col">
            {ourJourney.milestones.map((item, index) => (
              <li key={item.year} className="relative pb-10 pl-[46px] last:pb-0 md:pl-16">
                {index < ourJourney.milestones.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[12px] top-[26px] w-0.5 bg-[#6b6b6b] md:left-[14px]" />
                )}
                <span aria-hidden="true" className="absolute left-0 top-[4px] size-[26px] rounded-full bg-brand-green md:size-[30px]" />
                <p className="font-sub text-[25px] font-bold leading-tight text-crimson md:text-[32px]">{item.year}</p>
                <h3 className={`type-h3 mt-2 max-w-[260px] md:max-w-md ${ink}`}>{item.title}</h3>
                <p className={`mt-3 text-base leading-[1.6] md:text-base ${ink}`}>{item.description}</p>
              </li>
            ))}
          </ol>

          <figure ref={revealRef} className="mx-auto mt-16 max-w-[320px] md:mt-0 md:max-w-none">
            <div className="relative p-[3.5%]">
              <RoughFrame />
              <img src={growthcamp2026} alt="Peserta GrowthCamp 2026 berfoto bersama di ruang kelas" loading="lazy" decoding="async" className="relative block aspect-[16/9] w-full object-cover" />
            </div>
            <figcaption className="mt-2 text-center font-display text-base font-bold text-black md:text-xl">{ourJourney.photoCaption}</figcaption>
          </figure>
        </div>

      </div>
    </section>
  );
}

function Purpose() {
  return (
    <section aria-labelledby="purpose-title" className="bg-white">
      <div className={`${container} pb-16 pt-12 md:pb-24 md:pt-16`}>
        <h2 id="purpose-title" className={`type-h2 text-center ${sectionTitle}`}><Lines lines={ourPurpose.title} /></h2>

        <div className="mt-8 flex flex-col gap-8 md:mt-14 md:grid md:grid-cols-[5fr_7fr] md:items-start md:gap-8">
          <div ref={revealRef} className="rounded-[28px] border border-[#24272b] bg-paper-soft px-5 pb-8 pt-6 md:sticky md:top-28 md:px-10 md:py-10">
            <p className={`text-base font-semibold ${ink}`}>{ourPurpose.visionLabel}</p>
            <p className={`mt-4 font-sub text-[23px] font-bold leading-[1.43] md:text-[30px] ${ink}`}>{ourPurpose.vision}</p>
          </div>
          <div ref={revealRef} className="rounded-[28px] bg-brand-green px-5 pb-10 pt-8 text-white md:px-10 md:py-10">
            <h3 className="font-display text-xl font-bold md:text-2xl">{ourPurpose.missionLabel}</h3>
            <ol className="mt-8 flex flex-col">
              {ourPurpose.missions.map((mission, index) => (
                <li key={mission.title} className="relative grid grid-cols-[32px_1fr] gap-x-3 pb-8 last:pb-0">
                  {index < ourPurpose.missions.length - 1 && (
                    <span aria-hidden="true" className="absolute bottom-2 left-[15px] top-11 w-0.5 rounded-full bg-white" />
                  )}
                  <span className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${index % 2 === 0 ? "bg-rose text-white" : "bg-white text-black"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="type-title self-center">{mission.title}</h4>
                  <p className="col-start-2 mt-4 text-base leading-[1.6]">{mission.description}</p>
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
    <section aria-labelledby="values-title" className="bg-white">
      <div className={`${container} pb-16 pt-8 md:pb-24 md:pt-12`}>
        <h2 id="values-title" className={`type-h2 text-center ${sectionTitle}`}><Lines lines={ourValues.title} /></h2>
        <p className={`mx-auto mt-3 max-w-3xl text-center font-sub text-base font-bold leading-[1.6] md:mt-6 md:text-lg ${ink}`}>{ourValues.description}</p>
        <ul className="mt-6 flex flex-col gap-4 md:mt-12 md:grid md:grid-cols-3 md:gap-6">
          {ourValues.values.map((value) => {
            const { card, Icon } = valueStyles[value.tone];
            return (
              <li ref={revealRef} key={value.title} className={`rounded-[20px] px-[18px] pb-7 pt-6 md:px-8 md:pb-10 md:pt-8 ${card}`}>
                <div className="flex items-center gap-6">
                  <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="type-title uppercase">{value.title}</h3>
                </div>
                <p className="mt-4 text-base font-semibold leading-[1.6] md:text-base">{value.description}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-12 font-sub text-base font-bold leading-[1.75] text-brand-green md:mt-16 md:text-center md:text-2xl md:leading-[1.5]">{ourValues.closing}</p>
      </div>
    </section>
  );
}

function StatCard({ value, label, wide = false, tall = false }: { value: string; label: string; wide?: boolean; tall?: boolean }) {
  return (
    <li ref={revealRef} className={`flex flex-col items-center justify-center rounded-xl bg-rose px-3 py-4 text-center text-white md:min-h-[150px] ${tall ? "min-h-[168px]" : "min-h-[106px]"} ${wide ? "col-span-2 md:col-span-1" : ""}`}>
      <span className={`font-display font-bold italic leading-none md:text-[64px] ${tall ? "text-[60px]" : "text-[50px]"}`}><CountUp value={value} /></span>
      <span className="mt-2 font-body text-base font-semibold leading-tight md:text-lg">{label}</span>
    </li>
  );
}

function Impact() {
  const { mentorship, team } = ourImpact;
  return (
    <section aria-labelledby="impact-title" className="bg-white">
      <div className={`${container} pb-16 pt-8 md:pb-24 md:pt-12`}>
        <h2 id="impact-title" className={`type-h2 text-center ${ink}`}>
          <span className="block">{ourImpact.title}</span>
          <span className="block">{ourImpact.accent}</span>
        </h2>
        <p className={`mt-6 text-base font-semibold leading-[1.6] md:mx-auto md:max-w-3xl md:text-center md:text-lg ${ink}`}>{ourImpact.description}</p>

        <div className="mt-12 md:mt-16 md:grid md:grid-cols-[3fr_2fr] md:gap-12">
          <div>
            <h3 className={`type-title whitespace-nowrap text-center ${ink}`}>{mentorship.title}</h3>
            <p className={`mt-4 text-center text-base font-semibold ${ink}`}>{mentorship.year}</p>
            <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {mentorship.stats.map((stat, index) => <StatCard key={stat.label} {...stat} wide={index === 2} />)}
            </ul>
          </div>
          <div className="mt-20 md:mt-0">
            <h3 className={`type-title text-center ${ink}`}>{team.title}</h3>
            <p className={`mt-4 text-center text-base font-semibold ${ink}`}>{team.year}</p>
            <p className={`mt-4 text-base leading-[1.6] md:hidden ${ink}`}>{team.description}</p>
            <ul className="mt-8 grid grid-cols-2 gap-5 md:mt-6 md:gap-4">
              {team.stats.map((stat) => <StatCard key={stat.label} {...stat} tall />)}
            </ul>
          </div>
        </div>
        <p className={`mt-8 hidden text-center text-base leading-[1.6] md:mx-auto md:block md:max-w-3xl ${ink}`}>{team.description}</p>
      </div>
    </section>
  );
}

// Positions (in % of a 390×600 box) taken from the mobile design; the box scales as one piece.
const winnerLayout = [
  { photo: "left-[7.7%] top-[3.7%] w-[52.8%]", label: "left-[36%] top-[29.5%] -rotate-[15deg]" },
  { photo: "left-[39.2%] top-[32%] w-[53.6%]", label: "left-[61%] top-[58%] rotate-[15deg]" },
  { photo: "-left-[2.8%] top-[56.2%] w-[63.3%]", label: "left-[33%] top-[80%] -rotate-[15deg]" },
] as const;

function Winners() {
  return (
    <section aria-labelledby="winners-title" className="overflow-hidden bg-white">
      <div className={`${container} md:grid md:grid-cols-[5fr_6fr] md:items-center md:gap-10`}>
        <div>
          <h2 id="winners-title" className={`type-h2 ${ink}`}><Lines lines={ourWinners.title} /></h2>
          <div className="relative mx-auto mt-14 w-fit px-6 md:mx-0 md:mt-12 md:px-8">
            <img src={starA} alt="" aria-hidden="true" className="absolute -top-6 left-0 w-10 -rotate-12 md:w-12" />
            <p className="font-display text-[34px] font-bold italic leading-none text-black md:text-[48px]">{ourWinners.heading}</p>
            <img src={starB} alt="" aria-hidden="true" className="absolute -bottom-5 right-0 w-10 rotate-12 md:w-12" />
          </div>
          <ul className="mt-10 flex flex-col gap-5">
            {ourWinners.winners.map((winner) => (
              <li key={winner.name} className="border-l-4 border-sun pl-5">
                <p className={`font-display text-2xl font-bold ${ink}`}>{winner.name}</p>
                <p className="mt-1 font-sub text-base font-semibold text-[#42474b]">{winner.award} · {winner.event}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-6 aspect-[390/600] w-full max-w-[460px] md:mt-0 md:max-w-[560px]">
          <img src={trophy} alt="" aria-hidden="true" loading="lazy" className="absolute -left-[14%] -top-[3.3%] w-[151%] max-w-none" />
          {ourWinners.winners.map((winner, index) => (
            <figure key={winner.name}>
              <img
                src={winnerPhotos[winner.photo]}
                alt={`${winner.name} dengan penghargaan ${winner.event}`}
                loading="lazy"
                decoding="async"
                className={`absolute h-auto ${winnerLayout[index].photo}`}
              />
              <figcaption
                className={`absolute w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#24272b]/85 px-2 py-2.5 text-center text-white md:rounded-2xl md:py-3 ${winnerLayout[index].label}`}
              >
                <span className="block font-display text-[17px] font-bold leading-tight text-[#ffe36e] md:text-2xl">{winner.name}</span>
                <span className="hidden font-sub text-sm font-bold leading-snug md:block">{winner.award}</span>
                <span className="hidden font-sub text-sm font-bold leading-snug md:block">{winner.event}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <p className="mt-10 bg-sun px-6 py-6 text-center font-display text-[23px] font-bold leading-[1.5] text-black md:mt-16 md:py-10 md:text-[30px]">
        {ourWinners.closing}
      </p>
    </section>
  );
}

function People() {
  return (
    <section aria-labelledby="people-title" className="mt-14 bg-brand-green md:mt-20">
      <div className="bg-[linear-gradient(to_bottom,#53d4b4,#2ecba4)] pb-14 pt-12 md:pb-20 md:pt-20">
        <div className={container}>
          <h2 id="people-title" className="type-h2 text-center text-white">{ourPeople.title}</h2>
          <div className="relative mx-auto mt-10 w-[71%] max-w-[640px] md:mt-14">
            <Sparkle className="-right-[14%] -top-[10%] w-[22%]" />
            <div className="bg-white p-[3.6%] pb-[11%]">
              <img src={peoplePlayful} alt="Tim pengurus GCC berfoto bersama dengan pose ceria" loading="lazy" decoding="async" className="block aspect-[639/465] w-full object-cover" />
            </div>
            <Sparkle className="-bottom-[12%] -left-[16%] w-[22%]" />
          </div>
        </div>
      </div>

      <ul className="flex flex-col gap-[3px] bg-white pt-[3px] md:grid md:grid-cols-3 md:gap-[3px]">
        {ourPeople.divisions.map((division) => (
          <li key={division.title} className="relative isolate flex min-h-[160px] flex-col items-center justify-center overflow-hidden px-4 py-6 text-center md:min-h-[260px] md:px-8">
            <img src={divisionPhotos[division.photo]} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[#2ecba4]/80" />
            <h3 className="type-h3 text-white">{division.title}</h3>
            <p className="mt-2 max-w-[340px] type-body text-white">{division.description}</p>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="h-[3px] bg-white" />
      <div aria-hidden="true" className="h-[148px] bg-brand-green md:h-24" />
    </section>
  );
}

function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-citron">
      <div className={`${container} pb-14 pt-16 text-center md:py-24`}>
        <h2 id="closing-title" className={`type-h2 ${ink}`}><Lines lines={aboutClosing.title} /></h2>
        <p className="mx-auto mt-8 max-w-2xl text-base font-semibold leading-[1.6] text-black md:text-lg">{aboutClosing.description}</p>
        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 md:mt-10 md:flex-row md:justify-center md:gap-4">
          <CtaLink to={aboutClosing.actions[0].to} variant="rose" size="lg" fullWidth className="min-h-[52px] !border-crimson !bg-crimson text-base font-bold hover:!border-crimson-hover hover:!bg-crimson-hover md:w-auto md:px-10">
            {aboutClosing.actions[0].label}
            <CtaArrow size={18} />
          </CtaLink>
          <CtaLink to={aboutClosing.actions[1].to} variant="white" size="lg" fullWidth className={`min-h-[52px] !border-brand-green text-base font-bold md:w-auto md:px-10 ${ink}`}>
            {aboutClosing.actions[1].label}
          </CtaLink>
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
      <Winners />
      <People />
      <Closing />
    </main>
  );
}
