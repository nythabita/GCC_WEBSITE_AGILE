import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { BackLink, Eyebrow, PageContainer } from "../components/content/blocks";
import { buttonStyles } from "../components/UI/button-styles";
import { formConfigs } from "../../shared/forms";
import { describeAnswers } from "../lib/application-view";
import type { SavedApplication } from "../lib/gcc-api";

// "Pengajuan Saya": read-only view of everything the signed-in user has submitted, so a submission is not a one-time black box.
// Submissions are immutable in the backend (one per program, no edit), so this page only shows them.

const formatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "short" });
const formLink: Record<string, string> = { growthcamp: "/learn/growthcamp/form", growthx: "/apply/growthwork", growthconnect: "/apply/growthclient/form" };

function Submission({ item }: { item: SavedApplication }) {
  const config = formConfigs[item.program_slug];
  const rows = describeAnswers(item.program_slug, item.answers);
  return (
    <section aria-labelledby={`app-${item.id}`} className="rounded-2xl bg-white p-5 text-forest">
      <h2 id={`app-${item.id}`} className="font-brand text-[26px] leading-none tracking-normal">{config.programName}</h2>
      <p className="mt-3 text-[13px] font-semibold text-forest/80">Dikirim {formatter.format(new Date(item.submitted_at))}</p>
      <p className="mt-1 break-all text-[12px] text-forest/70">Nomor pengajuan: {item.id}</p>
      <details className="mt-4">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-teal-deep">Lihat jawaban saya</summary>
        <dl className="mt-2 flex flex-col gap-4">
          {rows.map((row, index) => (
            <div key={`${row.label}-${index}`}>
              <dt className="text-[13px] font-semibold text-forest/70">{row.label}</dt>
              <dd className="mt-1 whitespace-pre-line break-words text-[15px] font-semibold leading-6">{row.value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}

export default function MyApplicationsPage() {
  const { session, services } = useAuth();
  const [items, setItems] = useState<SavedApplication[] | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const userId = session?.user.id;
  const token = session?.access_token;

  useEffect(() => {
    const previous = document.title;
    document.title = "Pengajuan Saya — Growth Consulting";
    return () => { document.title = previous; };
  }, []);

  useEffect(() => {
    let alive = true;
    if (!userId || !token || !services) return;
    void services.api.listApplications({ userId, accessToken: token })
      .then((rows) => { if (alive) { setItems(rows); setError(""); } })
      .catch((failure: unknown) => { if (alive) setError(failure instanceof Error ? failure.message : "Pengajuan belum dapat dimuat."); });
    return () => { alive = false; };
  }, [userId, token, services, retry]);

  const submitted = new Set(items?.map((item) => item.program_slug));
  const pending = (Object.keys(formConfigs) as (keyof typeof formConfigs)[]).filter((slug) => !submitted.has(slug));

  return (
    <main className="bg-[#f3faf8] pb-12 pt-[33px] md:pb-20">
      <PageContainer className="md:max-w-2xl">
        <BackLink to="/profil">Kembali ke profil</BackLink>
        <Eyebrow className="mt-5">Akun GCC</Eyebrow>
        <h1 className="mt-4 font-display text-[43px] font-bold italic leading-[1.1] tracking-normal">Pengajuan Saya</h1>
        <p className="mt-3 text-base font-semibold leading-6">
          Masuk sebagai {session?.user.email}. Semua jawaban yang sudah Anda kirim tersimpan di sini dan dapat dibaca kapan saja. Pengajuan yang sudah dikirim tidak dapat diubah.
        </p>

        {error && (
          <div role="alert" className="mt-6">
            <p className="text-sm font-semibold text-berry">{error}</p>
            <button type="button" onClick={() => { setError(""); setItems(null); setRetry((x) => x + 1); }} className={`${buttonStyles({ variant: "outline", size: "lg", className: "text-[15px]" })} mt-3`}>Coba lagi</button>
          </div>
        )}
        {!error && !items && <p role="status" className="mt-6 text-sm font-semibold">Memuat pengajuan…</p>}

        {items && (
          <div className="mt-6 flex flex-col gap-4">
            {items.length === 0 && <p className="rounded-2xl bg-white p-5 text-[15px] font-semibold leading-6">Belum ada pengajuan. Pilih program untuk mulai mengisi formulir; nama dan email Anda terisi otomatis dari akun Google.</p>}
            {items.map((item) => <Submission key={item.id} item={item} />)}
            {pending.map((slug) => slug === "growthx" ? null : (
              <Link key={slug} to={formLink[slug]} className={buttonStyles({ variant: "outline", size: "lg", fullWidth: true, className: "text-[15px]" })}>
                Isi formulir {formConfigs[slug].programName}
              </Link>
            ))}
          </div>
        )}
      </PageContainer>
    </main>
  );
}
