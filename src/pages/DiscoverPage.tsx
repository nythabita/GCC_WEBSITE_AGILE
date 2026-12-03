import { Link } from "react-router";
import { ArrowRight, BookOpen, Check, Goal, Users } from "lucide-react";
import { logoGrowthCamp, logoGrowthClient, logoGrowthWork } from "../assets/brand";
import { mentorAkmal, mentorKevin } from "../assets/discover";
import { heroCircles, programCardBackground } from "../assets/home";
import HeroCollage from "../components/discover/HeroCollage";
import DetailButton from "../components/UI/detail-button";
import { buttonStyles } from "../components/UI/button-styles";
import {
  discoverHero,
  discoverImpact,
  discoverJourney,
  discoverMentors,
  discoverPrograms,
  findYourWay,
  whyGrow,
  type DiscoverProgram,
} from "../data/discover-content";
import { community } from "../data/site-content";
import CountUp from "../components/motion/CountUp";
import { revealRef } from "../components/motion/reveal";
import { useTapEffect } from "../components/motion/useTapEffect";

// Landing page (/), from the Figma frame "GCC_Discover Revisi" (1. DISCOVER). Mobile values are the
// design's 390px frame; md+ spreads the same blocks into columns.

const whyIcons = { structure: Goal, doing: BookOpen, people: Users } as const;

// Logos inside the program cards.
const programLogos: Record<DiscoverProgram["slug"], { src: string; alt: string; className: string }> = {
  growthcamp: { src: logoGrowthCamp, alt: "Logo GrowthCamp", className: "mr-1 w-[77px] md:mr-0 md:w-[96px]" },
  growthwork: { src: logoGrowthWork, alt: "Logo GrowthWork", className: "w-[102px]" },
  growthclient: { src: logoGrowthClient, alt: "Logo GrowthClient", className: "w-[60px]" },
};

const mentorPhotos: Record<string, string> = { "Akmal Faqih Imani": mentorAkmal, "Kevin Chandrico Ulaan": mentorKevin };

const stepTones = {
  white: "bg-white text-[#24272b]",
  azure: "bg-azure text-white",
  rose: "bg-rose text-white",
} as const;

function YellowAccent() {
  return <span aria-hidden="true" className="block h-[5px] w-[120px] rounded-full bg-[#f0d070]" />;
}

function Hero() {
  const [first, second, last] = discoverHero.title;
  const tap = useTapEffect();
  return (
    <section aria-labelledby="discover-title" className="relative overflow-hidden bg-brand-green text-white">
      <img src={heroCircles} alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-0 w-[390px] max-w-none select-none md:w-[560px] lg:w-[720px]" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-6 px-6 pb-8 pt-[34px] md:grid-cols-2 md:items-center md:gap-12 md:px-8 md:py-20 lg:gap-16 lg:py-28">
        <div>
          <h1 id="discover-title" className="font-display text-[34px] font-bold leading-[1.22] md:text-[56px] md:leading-[1.1] lg:text-[72px]">
            <span className="block">{first}</span>
            <span className="block">{second}</span>
            <span className="block text-[#1a1a1a]">{last}</span>
          </h1>
          <p className="mt-3 max-w-[340px] text-sm font-medium leading-[1.4] text-paper md:max-w-xl md:text-lg">{discoverHero.description}</p>
          <div className="mt-[22px] flex flex-col gap-3 md:flex-row md:gap-4">
            {discoverHero.actions.map((action, index) => (
              <Link
                key={action.to}
                to={action.to}
                {...tap(action.to)}
                className={buttonStyles({
                  variant: index === 0 ? "rose" : "white",
                  size: "lg",
                  fullWidth: true,
                  className: `min-h-[52px] text-[15px] font-bold md:w-auto ${index === 0 ? "md:order-2" : "!border-brand-green md:order-1"}`,
                })}
              >
                {action.label}
                {index === 0 && <ArrowRight size={18} aria-hidden="true" />}
              </Link>
            ))}
          </div>
        </div>
        <div className="-mx-6 pt-2 md:mx-0 md:pt-0">
          <HeroCollage />
        </div>
      </div>
    </section>
  );
}

function WhyGrow() {
  return (
    <section aria-labelledby="why-grow-title" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 pb-[60px] pt-[38px] md:px-8 md:py-20">
        <h2 id="why-grow-title" className="mx-auto max-w-[220px] text-center font-display text-[28px] font-bold italic leading-[1.22] text-black md:max-w-none md:text-5xl">
          {whyGrow.title}
        </h2>
        <ul className="mt-[34px] flex flex-col gap-3 md:mt-12 md:grid md:grid-cols-3 md:gap-6">
          {whyGrow.items.map((item) => {
            const Icon = whyIcons[item.icon];
            return (
              <li ref={revealRef} key={item.title} className="grid grid-cols-[24px_1fr] gap-x-[22px] rounded-xl border border-black bg-white px-[18px] py-[18px] md:px-6 md:py-6">
                <Icon size={22} strokeWidth={2.25} aria-hidden="true" className="mt-0.5 text-brand-green" />
                <div>
                  <h3 className="font-sub text-lg font-bold leading-snug text-[#24272b]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.53] text-[#24272b]">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// From lg the three cards share one grid (subgrid rows), so title, tagline, text, tags and button line up across cards.
function DiscoverProgramCard({ program }: { program: DiscoverProgram }) {
  const logo = programLogos[program.slug];
  const titleId = `discover-program-${program.slug}`;
  return (
    <article ref={revealRef} aria-labelledby={titleId} className="relative isolate flex flex-col overflow-hidden rounded-[15px] border border-white bg-brand-green px-[17px] pb-7 pt-5 text-white md:mx-auto md:w-full md:max-w-xl md:px-7 md:pt-7 lg:row-span-6 lg:mx-0 lg:grid lg:max-w-none lg:grid-rows-subgrid">
      <img src={programCardBackground} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
      <div className="flex items-center justify-between gap-3 lg:row-start-1">
        <h3 id={titleId} className="font-brand text-[26px] leading-none">{program.name}</h3>
        <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" className={`h-auto min-w-0 shrink object-contain ${logo.className}`} />
      </div>
      {program.status && (
        <p className="mt-4 w-fit rounded-full border border-[#f0d070] bg-[#f0d070] px-3 py-0.5 text-[13px] font-bold text-[#24272b] lg:row-start-2">{program.status}</p>
      )}
      <p className={`${program.status ? "mt-4 text-2xl" : "mt-3 text-[21px]"} font-display font-bold italic leading-[1.4] text-mist md:text-[22px] lg:row-start-3 lg:mt-4`}>
        {program.tagline.map((line) => <span key={line} className="block">{line}</span>)}
      </p>
      <div className="lg:row-start-4">
        {program.paragraphs.map((paragraph, index) => (
          <p key={paragraph} className={`${index === 0 ? "mt-4 text-[15px]" : "mt-4 text-sm"} leading-[1.53]`}>{paragraph}</p>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap content-start gap-x-2 gap-y-2 lg:row-start-5">
        {program.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-sun px-2 py-0.5 text-xs font-semibold leading-[21px] text-[#24272b]">{tag}</li>
        ))}
      </ul>
      {/* Below lg the button is the berry-to-white sweep pill (same as "Explore GrowthCamp"); from lg it is white-to-berry. */}
      <div className="mt-7 lg:hidden">
        <DetailButton tone="berry" to={program.cta.to} label={program.cta.label} className="w-full" />
      </div>
      <div className="mt-7 hidden lg:row-start-6 lg:block">
        <DetailButton to={program.cta.to} label={program.cta.label} className="w-full" />
      </div>
    </article>
  );
}

function FindYourWay() {
  return (
    <section aria-labelledby="find-way-title" className="mx-auto w-full max-w-7xl px-6 pt-12 md:px-8 md:pt-20">
      <YellowAccent />
      <h2 id="find-way-title" className="mt-[31px] font-display text-[27px] font-bold italic leading-[1.3] text-white md:text-5xl">{findYourWay.title}</h2>
      <p className="mt-4 max-w-[340px] text-base leading-[1.56] text-white md:max-w-2xl md:text-lg">
        <strong className="block font-bold">{findYourWay.lead}</strong>
        {findYourWay.description}
      </p>
      <div className="mt-[55px] flex flex-col gap-[27px] md:mt-12 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-0">
        {discoverPrograms.map((program) => <DiscoverProgramCard key={program.slug} program={program} />)}
      </div>
    </section>
  );
}

function Mentors() {
  return (
    <section aria-labelledby="mentors-title" className="mx-auto w-full max-w-7xl px-6 pt-[67px] md:px-8 md:pt-24">
      <h2 id="mentors-title" className="text-center font-display text-[28px] font-bold italic leading-[1.25] text-[#24272b] md:text-5xl">
        {discoverMentors.title.map((line) => <span key={line} className="block">{line}</span>)}
      </h2>
      <p className="mt-3 text-center font-sub text-base font-bold text-[#24272b] md:text-xl">{discoverMentors.subtitle}</p>
      <ul className="mt-[42px] flex flex-col gap-12 md:mx-auto md:mt-12 md:grid md:max-w-5xl md:grid-cols-2 md:gap-8">
        {discoverMentors.items.map((mentor) => (
          <li ref={revealRef} key={mentor.name} className="rounded-xl border border-black/50 bg-white px-[21px] pb-6 pt-[21px] md:px-7 md:pt-7">
            <div className="grid grid-cols-[82px_1fr] gap-x-5">
              <img src={mentorPhotos[mentor.name]} alt={`Foto ${mentor.name}`} width={82} height={96} loading="lazy" decoding="async" className="block h-24 w-[82px] bg-black object-cover" />
              <div>
                <h3 className="font-sub text-xl font-bold leading-[1.3] text-[#24272b]">{mentor.name}</h3>
                <p className="mt-2 text-[13px] font-bold text-[#24272b]">{mentor.role}</p>
                <p className="mt-1 text-sm leading-[1.5] text-[#24272b]">{mentor.position}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-[1.57] text-[#24272b]">{mentor.bio}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {mentor.highlights.map((item) => (
                <li key={item} className="grid grid-cols-[16px_1fr] gap-x-2.5 text-sm leading-[1.5] text-[#24272b]">
                  <Check size={16} aria-hidden="true" className="mt-0.5 text-brand-green" />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Journey() {
  return (
    <section aria-labelledby="journey-title" className="mx-auto w-full max-w-7xl px-6 pb-20 pt-[118px] text-white md:px-8 md:pb-24 md:pt-32">
      <YellowAccent />
      <h2 id="journey-title" className="mt-[27px] font-display text-[28px] font-bold leading-[1.3] md:text-5xl">{discoverJourney.title}</h2>
      <p className="mt-4 max-w-[340px] text-base leading-[1.56] md:max-w-2xl md:text-lg">{discoverJourney.description}</p>
      <ol className="mt-12 flex flex-col md:grid md:grid-cols-3 md:gap-8">
        {discoverJourney.steps.map((step, index) => (
          <li key={step.number} className="relative grid grid-cols-[30px_1fr] gap-x-[30px] pb-7 md:block md:pb-0">
            {index < discoverJourney.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[14px] top-8 w-0.5 bg-white md:hidden" />}
            <span className={`relative flex size-[30px] items-center justify-center rounded-full text-[13px] font-bold ${stepTones[step.tone]}`}>{step.number}</span>
            <div className="md:mt-4">
              <h3 className="font-brand text-[21px] leading-none">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.53]">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <DetailButton tone="berry" to={discoverJourney.cta.to} label={discoverJourney.cta.label} className="mt-5 w-full md:mt-12 md:inline-flex md:w-auto" />
    </section>
  );
}

function Impact() {
  return (
    <section aria-labelledby="impact-title" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 pb-[70px] pt-[43px] md:px-8 md:py-24">
        <h2 id="impact-title" className="text-center font-display text-[28px] font-bold italic leading-[1.25] text-[#24272b] md:text-5xl">
          {discoverImpact.title.map((line) => <span key={line} className="block">{line}</span>)}
        </h2>
        <p className="mx-auto mt-[38px] max-w-[342px] text-base leading-[1.56] text-[#24272b] md:max-w-2xl md:text-center md:text-lg">{discoverImpact.description}</p>

        <h3 className="mt-[50px] text-center font-display text-[40px] font-bold italic leading-[1.1] text-black md:mt-20 md:text-6xl">{discoverImpact.trackRecordTitle}</h3>
        <ul className="mx-auto mt-[22px] grid max-w-[351px] grid-cols-2 gap-x-[23px] gap-y-[21px] md:mt-12 md:max-w-5xl md:grid-cols-4 md:gap-6">
          {discoverImpact.stats.map((stat) => (
            <li ref={revealRef} key={stat.label} className="flex min-h-[106px] flex-col items-center justify-center rounded-[10px] bg-rose px-3 py-3 text-center text-white md:min-h-[150px]">
              <p className="font-display text-5xl font-bold italic leading-none md:text-6xl"><CountUp value={stat.value} /></p>
              <p className="mt-2 font-display text-base font-bold leading-tight md:text-xl">{stat.label}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto md:mt-8 md:max-w-2xl">
          <h3 className="mt-[50px] font-display text-[22px] font-bold italic leading-[1.3] text-[#24272b] md:text-3xl">{discoverImpact.practiceTitle}</h3>
          <p className="mt-3 text-[15px] leading-[1.53] text-[#24272b] md:text-lg">{discoverImpact.practiceDescription}</p>
          <Link to={discoverImpact.storyLink.to} className="btn-glow mt-5 inline-flex min-h-11 items-center rounded-t-md border-b-2 border-brand-green px-1 text-sm font-bold text-[#24272b]">
            {discoverImpact.storyLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section aria-labelledby="community-title" className="bg-citron px-6 pb-[60px] pt-[47px] md:py-20">
      <p className="text-center font-display text-xl font-bold italic text-black md:text-3xl">{community.eyebrow}</p>
      <h2 id="community-title" className="text-center font-brand text-[40px] leading-none text-iris md:text-6xl">{community.title}</h2>
      <ul className="mx-auto mt-[23px] flex max-w-[331px] flex-col gap-8 rounded-[10px] bg-white px-4 py-[45px] md:mt-12 md:max-w-4xl md:gap-10 md:px-12 md:py-14">
        {community.testimonials.map((item) => (
          <li key={item.text} className="flex items-center gap-2 rounded-full bg-bubble py-1.5 pl-1.5 pr-5 shadow-[5px_9px_1.8px_rgba(0,0,0,0.25)]" style={{ transform: `rotate(${item.tilt}deg)` }}>
            <span aria-hidden="true" className="flex size-[31px] shrink-0 items-center justify-center rounded-full bg-bubble-dot text-base leading-none md:size-9">{item.emoji}</span>
            <p className="font-sub text-[11px] font-medium leading-snug text-black md:text-base">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DiscoverPage() {
  return (
    <main>
      <Hero />
      <WhyGrow />
      {/* Brand green fades to near-white behind the mentors, then back to green for the journey. */}
      <div className="bg-[linear-gradient(to_bottom,var(--color-brand-green)_0%,#f8fdfc_67%,var(--color-brand-green)_81%)]">
        <FindYourWay />
        <Mentors />
        <Journey />
      </div>
      <Impact />
      <Community />
    </main>
  );
}
