import type { CSSProperties } from "react";
import { iconCheck, programCardBackground } from "../../assets/home";
import type { Program } from "../../data/site-content";
import DetailButton from "../UI/detail-button";
import { revealRef } from "../motion/reveal";

// Program card in the same light style as the Discover program showcase, so every logo keeps its
// contrast. The white GrowthWork logo gets a dark shadow behind it.
export default function ProgramCard({ program }: { program: Program }) {
  const titleId = `program-${program.slug}`;

  return (
    <article ref={revealRef} aria-labelledby={titleId} className="mx-auto w-full max-w-[326px] md:max-w-none">
      <div className="relative mx-auto min-h-[419px] w-full max-w-[296px] overflow-hidden rounded-[15px] border border-white bg-paper px-4 pb-8 pt-4 text-[#24272b] md:max-w-none md:min-h-[460px] md:px-6 md:pt-6 lg:min-h-[500px] lg:px-7">
        <img src={programCardBackground} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-10" />
        <div className="relative">
          <div className="flex items-center justify-between gap-2 md:flex-wrap md:items-start">
            <h2 id={titleId} className="type-h3">{program.name}</h2>
            <img src={program.logo.src} alt={program.logo.alt} width={program.logo.width} style={{ "--logo-w": `${program.logo.mobileWidth ?? program.logo.width}px`, "--logo-w-md": `${program.logo.width}px` } as CSSProperties} className={`h-auto w-(--logo-w) min-w-0 max-w-[40%] shrink object-contain md:ml-auto md:w-(--logo-w-md) md:-mt-1 md:max-w-full md:shrink-0 ${program.logo.mobileWidth ? "mr-1 mt-1 md:mr-0" : ""} ${program.slug === "growthwork" ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]" : ""}`} />
          </div>
          <p className="mt-4 inline-flex h-[30px] min-w-[200px] items-center justify-center rounded-[10px] bg-sun px-4 font-display text-xl font-bold italic leading-none text-black md:h-9 md:text-2xl">
            {program.badge}
          </p>
          <ul className="mt-3 flex flex-col gap-[14px] md:mt-5 md:gap-4">
            {program.benefits.map((benefit) => (
              <li key={benefit} className="grid grid-cols-[25px_1fr] items-start gap-x-3 md:grid-cols-[28px_1fr]">
                <img src={iconCheck} alt="" aria-hidden="true" className="size-[25px] md:size-7" />
                <span className="font-sub text-sm font-extrabold leading-snug md:text-sm md:leading-5">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <DetailButton tone="berry" to={program.href} label={program.cta} className="mx-auto mt-3 w-full max-w-[296px] md:max-w-none" />
    </article>
  );
}
