import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { BriefcaseBusiness, ChevronDown, ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import { logoGrowthWork } from "../assets/brand";
import { growthWorkCopy as copy, growthWorkJobs, jobCategories, jobIndustries, JOBS_PER_PAGE, type GrowthWorkJob } from "../data/growthwork-jobs";
import { revealRef } from "../components/motion/reveal";

// GrowthWork marketplace (/apply/growthwork), from the Figma frame "GrowthX — Mobile" in
// "3. PAGE APPLY (GROWTHWORK)". Search, filters and page live in the URL so links and Back keep them.

function matches(job: GrowthWorkJob, query: string, industry: string, category: string) {
  const text = `${job.company} ${job.industry} ${job.role} ${job.focus} ${job.title}`.toLowerCase();
  return (!query || text.includes(query.toLowerCase())) && (!industry || job.industry === industry) && (!category || job.role === category);
}

// Page numbers with an ellipsis, e.g. 1 2 3 … 7.
function pageItems(current: number, total: number): (number | "gap")[] {
  if (total <= 4) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((page) => page >= 1 && page <= total));
  if (current <= 2) pages.add(3);
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((page, index) => (index > 0 && page - sorted[index - 1] > 1 ? ["gap" as const, page] : [page]));
}

function Select({ id, label, icon: Icon, value, options, onChange }: { id: string; label: string; icon: typeof MapPin; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <Icon size={12} aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#6b7280]" />
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-11 w-full appearance-none rounded-[5px] border border-black/60 bg-white pl-7 pr-7 text-xs md:h-10 ${value ? "text-nav-ink" : "text-[#9ca3af]"}`}
      >
        <option value="">{label}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <ChevronDown size={14} aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-nav-ink" />
    </div>
  );
}

function JobCard({ job }: { job: GrowthWorkJob }) {
  const titleId = `job-${job.id}`;
  return (
    <li ref={revealRef}>
      <Link to={`/apply/growthwork/${job.id}`} aria-labelledby={titleId} className="grid grid-cols-[52px_1fr] gap-x-[26px] rounded-[10px] border border-black/50 bg-[#f1f1f1] px-2 py-2 pr-4 transition-colors duration-150 hover:bg-white">
        <span aria-hidden="true" className="flex size-[52px] items-center justify-center rounded-full bg-brand-green text-xl font-bold text-white">CC</span>
        <div className="py-0.5">
          <h2 id={titleId} className="text-base font-bold leading-tight text-black">{job.company}</h2>
          <p className="mt-0.5 text-xs font-medium text-black/60">{job.industry}</p>
          <ul aria-label="Peran dan fokus" className="mt-2 flex flex-wrap gap-x-2 gap-y-1.5">
            {[job.role, job.workMode, job.focus].map((tag) => (
              <li key={tag} className="rounded-full border border-rose bg-rose/30 px-3 py-0.5 text-xs font-semibold leading-[17px] text-black">{tag}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-black">{job.pay}</p>
        </div>
      </Link>
    </li>
  );
}

export default function GrowthWorkPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const industry = params.get("industri") ?? "";
  const category = params.get("kategori") ?? "";
  const [draft, setDraft] = useState(query);

  const filtered = growthWorkJobs.filter((job) => matches(job, query, industry, category));
  const totalPages = Math.max(1, Math.ceil(filtered.length / JOBS_PER_PAGE));
  const requested = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), totalPages) : 1;
  const visible = filtered.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value); else next.delete(key);
    }
    setParams(next);
  };
  const goTo = (target: number) => {
    update({ page: target > 1 ? String(target) : "" });
    document.getElementById("job-list")?.scrollIntoView();
  };
  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    update({ q: draft.trim(), page: "" });
  };

  return (
    <main className="bg-[linear-gradient(to_bottom,#fff_0%,var(--color-brand-green)_78%,#fff_93%)]">
      <div className="mx-auto w-full max-w-3xl px-6 pb-7 pt-[50px] md:px-8 md:pt-14">
        <Link to={copy.back.to} className="btn-glow inline-flex min-h-11 items-center gap-1 rounded-md pr-1 text-sm font-bold text-teal-deep">
          <ChevronLeft size={18} aria-hidden="true" />
          {copy.back.label}
        </Link>
        <p className="mt-1 text-base font-bold text-[#35574e]">{copy.lead}</p>
        <div className="mt-2 flex items-center justify-between gap-4">
          <h1 className="font-brand text-[29px] leading-none text-forest md:text-4xl">{copy.name}</h1>
          <img src={logoGrowthWork} alt="Logo GrowthWork" className="w-[96px] min-w-0 max-w-[40%] md:w-[150px]" />
        </div>

        <form role="search" onSubmit={onSearch} className="mt-5 flex gap-2.5">
          <label htmlFor="job-search" className="sr-only">Cari loker</label>
          <input
            id="job-search"
            type="search"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={copy.searchPlaceholder}
            className="h-11 min-w-0 flex-1 rounded-[5px] border border-black/60 bg-white px-3 text-sm text-nav-ink placeholder:text-[#9ca3af] md:h-10"
          />
          <button type="submit" aria-label="Cari loker" className="flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-brand-green text-white hover:bg-teal-active md:size-10">
            <Search size={16} aria-hidden="true" />
          </button>
        </form>
        <div className="mt-2.5 grid max-w-[296px] grid-cols-2 gap-2.5 md:max-w-md">
          <Select id="job-industry" label={copy.industryPlaceholder} icon={MapPin} value={industry} options={jobIndustries} onChange={(value) => update({ industri: value, page: "" })} />
          <Select id="job-category" label={copy.categoryPlaceholder} icon={BriefcaseBusiness} value={category} options={jobCategories} onChange={(value) => update({ kategori: value, page: "" })} />
        </div>
      </div>

      <section id="job-list" aria-label="Daftar loker GrowthWork" className="mx-auto w-full max-w-3xl scroll-mt-24 rounded-t-[40px] bg-paper px-[35px] pb-[50px] pt-[45px] shadow-[0_-7px_36px_rgba(0,0,0,0.25)] md:px-12">
        {visible.length > 0 ? (
          <ul className="flex flex-col gap-6">
            {visible.map((job) => <JobCard key={job.id} job={job} />)}
          </ul>
        ) : (
          <p role="status" className="py-10 text-center text-sm font-semibold text-nav-ink">{copy.emptyState}</p>
        )}

        {totalPages > 1 && (
          <nav aria-label="Halaman loker" className="mt-[30px] flex justify-center gap-1.5">
            <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1} aria-label="Halaman sebelumnya" className="flex size-11 items-center justify-center rounded-lg border border-nav-line bg-white text-[#35574e] disabled:opacity-40 md:size-9">
              <ChevronLeft size={14} aria-hidden="true" />
            </button>
            {pageItems(page, totalPages).map((item, index) =>
              item === "gap" ? (
                <span key={`gap-${index}`} aria-hidden="true" className="flex w-6 items-center justify-center text-[13px] text-[#667870]">…</span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => goTo(item)}
                  aria-label={`Halaman ${item}`}
                  aria-current={item === page ? "page" : undefined}
                  className={`flex size-11 items-center justify-center rounded-lg text-[13px] md:size-9 ${item === page ? "bg-brand-green font-semibold text-nav-ink" : "border border-nav-line bg-white font-medium text-[#35574e]"}`}
                >
                  {item}
                </button>
              ),
            )}
            <button type="button" onClick={() => goTo(page + 1)} disabled={page === totalPages} aria-label="Halaman berikutnya" className="flex size-11 items-center justify-center rounded-lg border border-nav-line bg-white text-[#35574e] disabled:opacity-40 md:size-9">
              <ChevronRight size={14} aria-hidden="true" />
            </button>
          </nav>
        )}
        <p className="mt-6 text-[11px] text-[#667870]">{copy.perPageNote}</p>
      </section>
    </main>
  );
}
