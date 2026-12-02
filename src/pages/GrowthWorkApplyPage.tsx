import { useRef, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router";
import { ArrowRight, FileText, X } from "lucide-react";
import { BackLink, JobNotFound } from "../components/growthwork/parts";
import { buttonStyles } from "../components/UI/button-styles";
import { useAuth } from "../auth/AuthContext";
import { googleIdentity } from "../auth/google-identity";
import { findJob, growthWorkCopy as copy } from "../data/growthwork-jobs";

// GrowthWork application (/apply/growthwork/:jobId/lamar, login required), from the second
// "GrowthX — Form" frame and "GrowthX — Form / Konfirmasi Simulasi" in Figma.
// Not connected to the backend yet: nothing is uploaded or stored; submitting shows the confirmation.
// The design's automatic bits (name filled from the CV, certificate detected from GrowthCamp) are left
// out for now, as agreed with the owner.

const MAX_CV_BYTES = 5 * 1024 * 1024;

type Field = "cv" | "name" | "birth" | "experience";
type Errors = Partial<Record<Field, string>>;

const inputClass = "w-full rounded-lg border border-nav-line bg-white px-3 text-[13px] text-nav-ink placeholder:text-[#99a39e] focus:border-brand-green";

function validateCv(file: File | null): string | undefined {
  if (!file) return "Unggah CV kamu dulu.";
  const isPdf = file.type === "application/pdf" || /\.pdf$/iu.test(file.name);
  if (!isPdf) return "CV harus berformat PDF.";
  if (file.size > MAX_CV_BYTES) return "Ukuran CV maksimal 5 MB.";
  return undefined;
}

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return <label htmlFor={htmlFor} className="block text-[13px] font-medium text-nav-ink">{children}</label>;
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} role="alert" className="mt-1.5 text-xs font-semibold text-berry">{message}</p> : null;
}

function Done() {
  const done = copy.done;
  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-3xl px-6 pb-14 pt-10 md:px-8 md:pt-14">
        <BackLink to={done.primary.to} label={done.back} />
        <p className="mt-6 text-[11px] font-bold uppercase text-forest">{done.eyebrow}</p>
        <p className="mt-5 font-brand text-[29px] leading-none text-forest">{copy.name}</p>
        <h1 className="mt-4 font-display text-[39px] font-bold italic leading-tight text-forest">{done.title}</h1>
        <p role="status" className="mt-2 text-base font-bold text-[#35574e]">{done.description}</p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <Link to={done.primary.to} className={buttonStyles({ variant: "berry", size: "lg", fullWidth: true, className: "min-h-[52px] text-[15px] font-bold md:w-auto" })}>{done.primary.label}</Link>
          <Link to={done.secondary.to} className={buttonStyles({ variant: "white", size: "lg", fullWidth: true, className: "min-h-[52px] !border-teal-deep text-[15px] font-bold text-forest md:w-auto" })}>
            {done.secondary.label}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function GrowthWorkApplyPage() {
  const job = findJob(useParams().jobId);
  const fileInput = useRef<HTMLInputElement>(null);
  const [cv, setCv] = useState<File | null>(null);
  const { session } = useAuth();
  // Pre-filled from the Google account; still editable.
  const [name, setName] = useState(() => googleIdentity(session).name);
  const [birth, setBirth] = useState("");
  const [experience, setExperience] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  if (!job) return <JobNotFound />;
  if (sent) return <Done />;

  const f = copy.form;
  const pickCv = (file: File | null) => {
    setCv(file);
    setErrors((current) => ({ ...current, cv: file ? validateCv(file) : current.cv }));
  };
  const clearCv = () => {
    setCv(null);
    if (fileInput.current) fileInput.current.value = "";
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {
      cv: validateCv(cv),
      name: name.trim() ? undefined : "Isi nama lengkap.",
      birth: birth.trim() ? undefined : "Isi tempat dan tanggal lahir.",
      experience: experience.trim() ? undefined : "Ceritakan pengalaman kerja kamu.",
    };
    setErrors(next);
    const firstError = (Object.keys(next) as Field[]).find((key) => next[key]);
    if (firstError) {
      document.getElementById(firstError === "cv" ? "cv-button" : `apply-${firstError}`)?.focus();
      return;
    }
    setSent(true);
    window.scrollTo(0, 0);
  };

  return (
    <main className="bg-[linear-gradient(to_bottom,#fff,var(--color-mint-wash))]">
      <form noValidate onSubmit={submit} aria-labelledby="apply-title">
        <div className="mx-auto w-full max-w-3xl px-6 pb-10 pt-[43px] md:px-8 md:pt-14">
          <div className="-ml-0.5 md:ml-0">
            <BackLink to={`/apply/growthwork/${job.id}`} label="Kembali" />
          </div>
          <h1 id="apply-title" className="sr-only">Lamar {job.title}</h1>
          <p className="mt-3 text-xs text-[#667870]">{f.intro}</p>

          <div className="mt-[19px]">
            <p id="cv-label" className="text-[13px] font-medium text-nav-ink">{f.cv.label}</p>
            <input ref={fileInput} id="apply-cv" type="file" accept="application/pdf,.pdf" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(event) => pickCv(event.target.files?.[0] ?? null)} />
            {cv ? (
              <div className="mt-[11px] flex min-h-[71px] items-center gap-3 rounded-lg border border-brand-green bg-mint-wash px-4">
                <FileText size={20} aria-hidden="true" className="shrink-0 text-teal-deep" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#35574e]">{cv.name}</p>
                  <p className="text-[11px] text-[#667870]">{(cv.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button type="button" id="cv-button" onClick={() => fileInput.current?.click()} className="min-h-11 px-1 text-xs font-semibold text-teal-deep underline underline-offset-2">Ganti</button>
                <button type="button" onClick={clearCv} aria-label="Hapus file CV" className="flex size-11 items-center justify-center text-[#667870]"><X size={16} aria-hidden="true" /></button>
              </div>
            ) : (
              <button
                type="button"
                id="cv-button"
                aria-labelledby="cv-label cv-button-text"
                aria-describedby={errors.cv ? "cv-error" : "cv-hint"}
                onClick={() => fileInput.current?.click()}
                className={`mt-[11px] flex min-h-[71px] w-full flex-col items-center justify-center rounded-lg border border-dashed bg-mint-wash ${errors.cv ? "border-berry" : "border-brand-green"}`}
              >
                <span id="cv-button-text" className="text-[13px] font-semibold text-[#35574e]">{f.cv.button}</span>
                <span id="cv-hint" className="mt-0.5 text-[11px] text-[#667870]">{f.cv.hint}</span>
              </button>
            )}
            <ErrorText id="cv-error" message={errors.cv} />
          </div>

          <div className="mt-[22px]">
            <Label htmlFor="apply-name">{f.name.label}</Label>
            <input id="apply-name" type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "name-error" : undefined} className={`${inputClass} mt-[11px] h-11 ${errors.name ? "!border-berry" : ""}`} />
            <ErrorText id="name-error" message={errors.name} />
          </div>

          <div className="mt-[22px]">
            <Label htmlFor="apply-birth">{f.birth.label}</Label>
            <input id="apply-birth" type="text" value={birth} onChange={(event) => setBirth(event.target.value)} placeholder={f.birth.placeholder} aria-invalid={errors.birth ? true : undefined} aria-describedby={errors.birth ? "birth-error" : undefined} className={`${inputClass} mt-[11px] h-11 ${errors.birth ? "!border-berry" : ""}`} />
            <ErrorText id="birth-error" message={errors.birth} />
          </div>

          <div className="mt-[22px]">
            <Label htmlFor="apply-experience">{f.experience.label}</Label>
            <textarea id="apply-experience" rows={3} value={experience} onChange={(event) => setExperience(event.target.value)} placeholder={f.experience.placeholder} aria-invalid={errors.experience ? true : undefined} aria-describedby={errors.experience ? "experience-error" : undefined} className={`${inputClass} mt-[11px] min-h-16 resize-y py-3 leading-5 ${errors.experience ? "!border-berry" : ""}`} />
            <ErrorText id="experience-error" message={errors.experience} />
          </div>
        </div>
        <div className="bg-white">
          <div className="mx-auto w-full max-w-3xl px-4 py-4 md:px-8">
            <button type="submit" className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-brand-green text-[15px] font-semibold text-nav-ink transition-colors duration-150 hover:bg-teal-active">
              {f.submit}
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}
