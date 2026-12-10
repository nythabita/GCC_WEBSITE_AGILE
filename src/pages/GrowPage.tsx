import { ArrowRight, BookOpen, Goal, Info, MessageSquareText } from "lucide-react";
import { growEnvelope } from "../assets/discover";
import { FaqList, StepBadge } from "../components/content/blocks";
import CtaLink from "../components/UI/cta-link";
import { growClosing, growFaq, growHero, keepMoving, nextStep, reflection, whatComesNext } from "../data/grow-content";
import { revealRef } from "../components/motion/reveal";

const icons = {
  book: <BookOpen size={22} aria-hidden="true" className="text-brand-blue" />,
  chat: <MessageSquareText size={22} aria-hidden="true" className="text-white" />,
  goal: <Goal size={22} aria-hidden="true" className="text-black" />,
};

// Badge colours in the design: blue, dark teal, crimson.
const badgeColors = { blue: "", teal: "!bg-teal-deep", red: "!bg-crimson" } as const;

const container = "mx-auto w-full max-w-7xl px-6 md:px-8";

// "Grow — Mobile" (1. DISCOVER).
export default function GrowPage() {
  return (
    <main>
      <div className="bg-[linear-gradient(to_bottom,#fbfefd,#aaeada_70%,#6cdabf)] pb-11 pt-[68px] md:bg-[linear-gradient(to_bottom,#fbfefd,#aaeada_75%,#fff)] md:pb-10">
        <div className={container}>
          <section aria-labelledby="grow-title" className="md:grid md:grid-cols-2 md:items-center md:gap-12">
            <div>
              <h1 id="grow-title" className="font-display text-[35px] font-bold italic leading-[1.05] text-black md:text-6xl">
                {growHero.title.map((line) => <span key={line} className="block">{line}</span>)}
              </h1>
              <p className="mt-5 text-base leading-snug text-black md:text-lg">{growHero.description}</p>
              <CtaLink to={growHero.cta.to} variant="berry" size="lg" fullWidth className="mt-7 text-[15px] md:w-auto">
                {growHero.cta.label}
                <ArrowRight size={18} aria-hidden="true" />
              </CtaLink>
            </div>
            <figure className="mx-auto mt-9 max-w-[226px] md:mt-0 md:max-w-[340px]">
              <img src={growEnvelope} alt="Foto tim GrowthWork dalam amplop" className="block h-auto w-full" />
              <figcaption className="-mt-2 -rotate-3 whitespace-nowrap text-center font-display text-[22px] font-bold text-black md:text-[28px]">{growHero.photoCaption}</figcaption>
            </figure>
          </section>

          <section id="kesempatan" aria-labelledby="next-title" className="mt-16 scroll-mt-24 md:mt-28">
            <p className="text-[11px] font-bold uppercase tracking-wide text-teal-deep md:text-sm">{whatComesNext.eyebrow}</p>
            <h2 id="next-title" className="mt-2 font-display text-[40px] font-bold italic leading-none text-black md:text-6xl">{whatComesNext.title}</h2>
            <div ref={revealRef} className="-mx-6 mt-5 rounded-[40px] bg-brand-green px-6 pb-8 pt-6 text-white md:mx-0 md:mt-10 md:rounded-[32px] md:p-12">
              <div className="px-5 md:flex md:items-center md:gap-6 md:px-0">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white"><Info size={22} aria-hidden="true" className="text-brand-blue" /></span>
                <p className="mt-7 font-brand text-[22px] leading-tight md:mt-0 md:text-4xl">
                  {whatComesNext.card.title.map((line) => <span key={line} className="block md:inline md:after:content-['_']">{line}</span>)}
                </p>
              </div>
              <ul className="mt-7 flex flex-col gap-3 md:mt-10 md:grid md:grid-cols-2 md:gap-5">
                {whatComesNext.opportunities.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-[#e2ebe7] bg-white px-4 pb-4 pt-4 md:px-7 md:pb-7 md:pt-6">
                    <span className="inline-block rounded-md bg-brand-green px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{item.tag}</span>
                    <h3 className="mt-2 text-[17px] font-semibold leading-snug text-forest md:text-xl">{item.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#34564d] md:text-base">{item.description}</p>
                  </li>
                ))}
              </ul>
              <CtaLink plain to={whatComesNext.card.cta.to} className="mx-auto mt-8 flex min-h-12 max-w-[302px] items-center justify-center gap-2 rounded-xl border border-brand-blue bg-white px-6 font-plain text-base font-black text-navy md:mt-10">
                {whatComesNext.card.cta.label}
                <ArrowRight size={16} aria-hidden="true" />
              </CtaLink>
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="moving-title" className="bg-white py-12 md:pb-20 md:pt-8">
        <div className={container}>
          <h2 id="moving-title" className="font-display text-[31px] font-bold italic leading-tight text-black md:text-5xl">{keepMoving.title}</h2>
          <p className="mt-4 text-base leading-snug text-black md:text-lg">{keepMoving.description}</p>
          <ol className="relative mt-8 flex max-w-xl flex-col gap-8 md:mt-12 md:grid md:max-w-none md:grid-cols-3 md:gap-8">
            <span aria-hidden="true" className="absolute hidden bottom-6 left-5 top-6 w-0.5 bg-black md:block md:bottom-auto md:right-5 md:top-5 md:h-0.5 md:w-auto" />
            {keepMoving.steps.map((step) => (
              <li key={step.title} className="relative flex items-start gap-4 after:absolute after:-bottom-7 after:left-[19px] after:top-[46px] after:w-0.5 after:bg-black last:after:hidden md:after:hidden md:flex-col md:gap-0 md:[&:nth-child(3)]:items-center md:[&:nth-child(3)]:text-center md:[&:nth-child(4)]:items-end md:[&:nth-child(4)]:text-right">
                <StepBadge number={step.number} tone={step.tone === "blue" ? "blue" : step.tone === "teal" ? "teal" : "rose"} className={`relative z-10 h-9 w-11 md:size-10 md:shadow-[0_0_0_8px_white] ${badgeColors[step.tone]}`} />
                <div className="pt-1.5 md:pt-5">
                  <h3 className="font-brand text-[17px] leading-tight text-black">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-snug text-black md:max-w-[280px]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="bg-[linear-gradient(to_bottom,#4dd2b2,var(--color-brand-green)_30%,var(--color-brand-green)_55%,#57d5b5_60%,#c1efe4)]">
        <section aria-labelledby="reflect-title" className="py-12 md:py-20">
          <div className={container}>
            <h2 id="reflect-title" className="font-display text-[35px] font-bold italic leading-[1.05] text-white md:text-5xl">
              {reflection.title.map((line) => <span key={line} className="block">{line}</span>)}
            </h2>
            <p className="mt-5 text-base leading-snug text-white/90 md:text-lg">{reflection.description}</p>
            <ul className="mt-8 flex flex-col gap-4 md:grid md:grid-cols-3">
              {reflection.items.map((item) => (
                <li ref={revealRef} key={item.label} className={`rounded-2xl p-5 ${item.tone === "rose" ? "bg-rose text-white" : "bg-white text-black"}`}>
                  <div className="flex items-center gap-3">
                    {icons[item.icon]}
                    <p className={`text-[11px] font-bold uppercase tracking-wide ${item.tone === "rose" ? "text-white" : "text-slate"}`}>{item.label}</p>
                  </div>
                  <h3 className="mt-4 font-display text-[26px] font-bold leading-tight">{item.title}</h3>
                  <p className="mt-2 text-base leading-snug">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="choose-title" className="pb-14 md:pb-24">
          <div className={container}>
            <h2 id="choose-title" className="font-display text-[31px] font-bold italic leading-tight text-white md:text-5xl">{nextStep.title}</h2>
            <p className="mt-4 text-base leading-snug text-white/90 md:text-lg">{nextStep.description}</p>
            <div className="mt-8 flex flex-col gap-4 md:grid md:grid-cols-2">
              {nextStep.cards.map((card) => (
                <div ref={revealRef} key={card.title} className={`rounded-2xl p-5 ${card.tone === "sun" ? "bg-sun" : "bg-mint-wash"}`}>
                  <h3 className={`font-brand text-[32px] leading-tight ${card.tone === "sun" ? "text-black" : "text-navy"}`}>{card.title}</h3>
                  <p className="mt-3 text-base leading-snug text-black">{card.description}</p>
                  <CtaLink to={card.cta.to} variant={card.tone === "sun" ? "white" : "sun"} size="md" fullWidth className="mt-5 text-[15px]">
                    {card.cta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </CtaLink>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="pb-16 md:pb-24">
          <div className={container}>
            <h2 id="faq-title" className="font-display text-[40px] font-bold italic leading-none text-white md:text-5xl">{growFaq.title}</h2>
            <div className="mt-6 md:max-w-2xl"><FaqList label="Pertanyaan umum Grow" items={growFaq.items} tone="white" /></div>
          </div>
        </section>
      </div>

      <section aria-label="Temukan jalurmu" className="bg-rose px-6 py-12 text-center md:py-20">
        <h2 className="font-brand text-[27px] leading-tight text-white md:text-4xl">{growClosing.title}</h2>
        <CtaLink to={growClosing.cta.to} variant="white" size="lg" fullWidth className="mx-auto mt-10 max-w-[302px] text-[15px] md:w-auto">
          {growClosing.cta.label}
          <ArrowRight size={16} aria-hidden="true" />
        </CtaLink>
      </section>
    </main>
  );
}
