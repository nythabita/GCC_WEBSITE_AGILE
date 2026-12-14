import { useParams } from "react-router";
import { BackLink, JobNotFound } from "../components/growthwork/parts";
import { findJob, growthWorkCopy as copy } from "../data/growthwork-jobs";
import CtaLink from "../components/UI/cta-link";

// GrowthWork listing detail (/apply/growthwork/:jobId), from the first "GrowthX — Form" frame in Figma.

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[6px_1fr] items-start gap-x-[7px] text-base leading-[1.6] text-[#35574e] md:text-base">
          <span aria-hidden="true" className="mt-[7px] size-1.5 rounded-full bg-brand-green" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function GrowthWorkJobPage() {
  const job = findJob(useParams().jobId);
  if (!job) return <JobNotFound />;

  return (
    <main className="bg-[linear-gradient(to_bottom,#fff,var(--color-mint-wash))]">
      <div className="mx-auto w-full max-w-3xl px-4 pt-[43px] md:px-8 md:pt-14">
        <div className="px-[26px] md:px-0">
          <BackLink to="/apply/growthwork" label="Kembali" />
        </div>
        <article aria-labelledby="job-title" className="mt-[18px]">
          <header className="rounded-xl bg-white px-4 pb-6 pt-4 md:px-6">
            <p className="w-fit rounded-full bg-mint-wash px-2.5 py-0.5 text-base font-medium text-[#35574e]">{copy.badge}</p>
            <h1 id="job-title" className="type-h1 mt-2 text-nav-ink">{job.title}</h1>
            <p className="mt-1.5 text-base text-[#667870]">{job.type}</p>
            <p className="mt-1 whitespace-pre-wrap text-base text-[#667870]">{job.meta}</p>
          </header>
          <div className="px-4 pb-10 pt-[26px] md:px-6">
            <h2 className="type-title text-nav-ink">{copy.sections.description}</h2>
            <p className="mt-2 text-base leading-[1.6] text-[#35574e] md:text-base">{job.description}</p>
            <h2 className="type-title mt-6 text-nav-ink">{copy.sections.responsibilities}</h2>
            <Bullets items={job.responsibilities} />
            <h2 className="type-title mt-6 text-nav-ink">{copy.sections.requirements}</h2>
            <Bullets items={job.requirements} />
          </div>
        </article>
      </div>
      <div className="bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-4 md:px-8">
          <CtaLink plain to={`/apply/growthwork/${job.id}/lamar`} className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-brand-green text-base font-bold text-nav-ink hover:bg-teal-active">
            {copy.applyCta}
          </CtaLink>
        </div>
      </div>
    </main>
  );
}
