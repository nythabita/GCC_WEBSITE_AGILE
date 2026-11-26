import { Link } from "react-router";
import { iconCheck, programCardBackground } from "../../assets/home";
import type { Program } from "../../data/site-content";
import { buttonStyles } from "../UI/button-styles";
import { revealRef } from "../motion/reveal";

// Program card from the latest Figma card design: green for the student programs,
// grey (#727272) for GrowthClient so the business (UMKM) side reads differently.
export default function ProgramCard({ program }: { program: Program }) {
  const titleId = `program-${program.slug}`;
  const surface = program.tone === "grey" ? "bg-[#727272]" : "bg-brand-green";

  return (
    <article ref={revealRef} aria-labelledby={titleId} className="mx-auto w-full max-w-[326px] md:max-w-none">
      <div className={`relative mx-auto min-h-[419px] w-full max-w-[296px] overflow-hidden rounded-[15px] px-4 pb-8 pt-4 text-white md:max-w-none md:min-h-[460px] md:px-6 md:pt-6 lg:min-h-[500px] lg:px-7 ${surface}`}>
        <img src={programCardBackground} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-5" />
        <div className="relative">
          <div className="flex items-start justify-between gap-2">
            <h2 id={titleId} className="font-brand text-[26px] leading-[1.15] lg:text-3xl">{program.name}</h2>
            <img src={program.logo.src} alt={program.logo.alt} width={program.logo.width} style={{ width: program.logo.width }} className="-mt-1 h-auto min-w-0 max-w-[40%] shrink object-contain md:max-w-[38%]" />
          </div>
          <p className="mt-4 inline-flex h-[30px] min-w-[200px] items-center justify-center rounded-[10px] bg-sun px-4 font-display text-xl font-bold italic leading-none text-black md:h-9 md:text-2xl">
            {program.badge}
          </p>
          <ul className="mt-3 flex flex-col gap-[14px] md:mt-5 md:gap-4">
            {program.benefits.map((benefit) => (
              <li key={benefit} className="grid grid-cols-[25px_1fr] items-start gap-x-3 md:grid-cols-[28px_1fr]">
                <img src={iconCheck} alt="" aria-hidden="true" className="size-[25px] md:size-7" />
                <span className="font-sub text-xs font-extrabold leading-[15px] md:text-sm md:leading-5">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Link to={program.href} className={buttonStyles({ variant: "rose", size: "xl", fullWidth: true, className: "mt-3" })}>
        {program.cta}
      </Link>
    </article>
  );
}
