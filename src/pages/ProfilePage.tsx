import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Award, Check } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { googleIdentity } from "../auth/google-identity";
import { BackLink, Eyebrow, PageContainer } from "../components/content/blocks";
import { buttonStyles } from "../components/UI/button-styles";
import { formConfigs, type ProgramSlug } from "../../shared/forms";
import type { SavedApplication } from "../lib/gcc-api";
import CtaLink from "../components/UI/cta-link";
import CtaArrow from "../components/UI/cta-arrow";

// Profil (/profil, login required): who is signed in, the editable display name, submission status per program, sign out.
// Same look as the program forms: pale mint page, white rounded-2xl cards, Garamond italic title, Garamond program names.

const card = "rounded-2xl bg-white p-5 text-forest md:p-6";
const cardTitle = "type-title";
const inputClass = "block h-[52px] w-full rounded-xl border border-line/70 bg-white px-4 text-sm font-semibold text-forest placeholder:font-normal placeholder:text-[#767f7b] focus:border-brand-blue disabled:opacity-60";
const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" });
const formLink: Record<ProgramSlug, string> = { growthcamp: "/learn/growthcamp/form", growthx: "/apply/growthwork", growthconnect: "/apply/growthclient/form" };
const programs = Object.keys(formConfigs) as ProgramSlug[];

function initials(name: string, email: string) {
  const words = (name || email).split(/[\s@._-]+/u).filter(Boolean);
  return ((words[0]?.[0] ?? "G") + (words.length > 1 ? (words[1][0] ?? "") : "")).toUpperCase();
}

function Avatar({ url, label }: { url: string; label: string }) {
  const [broken, setBroken] = useState(false);
  return url && !broken ? (
    <img src={url} alt="" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="size-20 shrink-0 rounded-full border-2 border-mint object-cover md:size-24" />
  ) : (
    <span aria-hidden="true" className="flex size-20 shrink-0 items-center justify-center rounded-full bg-teal-deep font-display text-[32px] font-bold italic text-white md:size-24 md:text-[38px]">{label}</span>
  );
}

export default function ProfilePage() {
  const { session, services } = useAuth();
  const user = session?.user;
  const google = googleIdentity(session);
  const picture = typeof user?.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : typeof user?.user_metadata?.picture === "string" ? user.user_metadata.picture : "";

  const [name, setName] = useState(google.name);
  const [nameStatus, setNameStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [nameError, setNameError] = useState("");
  const [items, setItems] = useState<SavedApplication[] | null>(null);
  const [listError, setListError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const userId = user?.id;
  const token = session?.access_token;

  // The saved profile name wins over the Google name once it exists.
  useEffect(() => {
    let alive = true;
    if (!userId || !token || !services) return;
    const access = { userId, accessToken: token };
    void services.api.getProfile(access).then((profile) => { if (alive && profile.full_name) setName(profile.full_name); }).catch(() => undefined);
    void services.api.listApplications(access).then((rows) => { if (alive) setItems(rows); }).catch(() => { if (alive) setListError(true); });
    return () => { alive = false; };
  }, [userId, token, services]);

  if (!user || !session || !services) return <main className="page-container py-16"><p role="alert">Profil belum tersedia.</p></main>;

  const saveName = async (event: FormEvent) => {
    event.preventDefault();
    const clean = name.trim();
    if (!clean || clean.length > 160) { setNameStatus("error"); setNameError("Nama harus diisi, maksimal 160 karakter."); return; }
    setNameStatus("saving"); setNameError("");
    try {
      await services.api.saveProfile(clean, { userId: user.id, accessToken: session.access_token });
      // Keep the Google metadata in step so forms pre-fill the new name too.
      const { error } = await services.client.auth.updateUser({ data: { full_name: clean } });
      if (error) throw error;
      setName(clean); setNameStatus("saved");
    } catch (failure) {
      setNameStatus("error");
      setNameError(failure instanceof Error && failure.name === "ApiError" ? failure.message : "Nama belum berhasil disimpan. Silakan coba lagi.");
    }
  };

  const signOut = async () => {
    if (busy) return;
    setBusy(true); setSignOutError("");
    const { error } = await services.client.auth.signOut({ scope: "local" });
    if (error) { setSignOutError("Keluar belum berhasil. Silakan coba lagi."); setBusy(false); }
  };

  const byProgram = new Map(items?.map((item) => [item.program_slug, item]));
  const displayName = name.trim() || google.name;
  const joined = user.created_at ? dateFormat.format(new Date(user.created_at)) : "";

  return (
    <main className="bg-[#f3faf8] pb-12 pt-[33px] md:pb-20">
      <PageContainer className="md:max-w-5xl">
        <BackLink to="/">Kembali ke beranda</BackLink>
        <Eyebrow className="mt-5">Akun GCC</Eyebrow>
        <h1 className="type-h1 mt-4 text-forest">Profil Saya</h1>
        <p className="-mr-2.5 mt-3 max-w-2xl text-base font-semibold leading-6 text-forest md:mr-0">Kelola nama akunmu dan pantau pengajuan program yang sudah kamu kirim.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-[320px_1fr] md:items-start md:gap-6">
          <section aria-label="Akun" className={`${card} md:sticky md:top-28`}>
            <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-5">
              <Avatar url={picture} label={initials(displayName, user.email ?? "")} />
              <div className="min-w-0">
                <p className="break-words font-display text-[28px] font-bold italic leading-[1.1] tracking-normal">{displayName || "Akun GCC"}</p>
                <p className="mt-1 break-all text-base font-semibold text-teal-deep">{user.email}</p>
              </div>
            </div>
            <dl className="mt-5 flex flex-col gap-3 border-t border-line/40 pt-5 text-base">
              <div className="flex items-baseline justify-between gap-3"><dt className="font-semibold text-forest/70">Masuk dengan</dt><dd className="font-semibold">Google</dd></div>
              {joined && <div className="flex items-baseline justify-between gap-3"><dt className="font-semibold text-forest/70">Bergabung</dt><dd className="font-semibold">{joined}</dd></div>}
            </dl>
            <button type="button" disabled={busy} onClick={() => void signOut()} className={`${buttonStyles({ variant: "outline", size: "lg", fullWidth: true, className: "text-base" })} mt-5`}>
              {busy ? "Keluar…" : "Keluar"}
            </button>
            {signOutError && <p role="alert" className="mt-3 text-base font-semibold text-berry">{signOutError}</p>}
          </section>

          <div className="flex flex-col gap-4 md:gap-6">
            <section aria-labelledby="profil-data" className={card}>
              <h2 id="profil-data" className={cardTitle}>Data diri</h2>
              <p className="mt-2 text-base font-semibold leading-5 text-forest/80">Nama ini terisi otomatis di formulir program. Kamu tetap bisa mengubahnya di tiap formulir.</p>
              <form noValidate onSubmit={(event) => void saveName(event)} className="mt-5">
                <label htmlFor="profil-name" className="block text-base font-semibold leading-6">Nama lengkap</label>
                <input id="profil-name" name="fullName" type="text" autoComplete="name" value={name} maxLength={160}
                  onChange={(event) => { setName(event.target.value); setNameStatus("idle"); setNameError(""); }}
                  aria-invalid={nameError ? true : undefined} aria-describedby={nameError ? "profil-name-error" : undefined}
                  className={`${inputClass} mt-3 ${nameError ? "!border-berry" : ""}`} />
                {nameError && <p id="profil-name-error" role="alert" className="mt-2 text-base font-semibold text-berry">{nameError}</p>}
                <label htmlFor="profil-email" className="mt-[22px] block text-base font-semibold leading-6">Email</label>
                <input id="profil-email" type="email" readOnly value={user.email ?? ""} aria-describedby="profil-email-hint" className={`${inputClass} mt-3 bg-mist/60 text-forest/80`} />
                <p id="profil-email-hint" className="mt-2 text-base font-semibold leading-5 text-forest/80">Email mengikuti akun Google dan tidak dapat diubah di sini.</p>
                <div className="mt-6 flex items-center gap-4">
                  <button type="submit" disabled={nameStatus === "saving"} className={buttonStyles({ variant: "berry", size: "lg", className: "min-w-40 text-base" })}>
                    {nameStatus === "saving" ? "Menyimpan…" : "Simpan perubahan"}
                  </button>
                  {nameStatus === "saved" && <p role="status" className="inline-flex items-center gap-1.5 text-base font-semibold text-teal-deep"><Check size={16} aria-hidden="true" />Tersimpan</p>}
                </div>
              </form>
            </section>

            <section aria-labelledby="profil-badge" className={card}>
              <h2 id="profil-badge" className={cardTitle}>Badge &amp; Sertifikasi</h2>
              <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl bg-paper p-5 text-forest sm:flex-row">
                <Award aria-hidden className="size-14 shrink-0 rounded-full bg-citron p-3" />
                <div>
                  <h3 className="type-title">Badge digital GCC</h3>
                  <span className="my-2 inline-block rounded-full bg-teal-deep px-3 py-1 text-sm font-semibold text-white">Dalam Pengembangan</span>
                  <p>Badge digital direncanakan untuk menandai keterampilan yang kamu tunjukkan selama program GCC. Bentuk, persyaratan, dan cara penerbitannya masih disusun.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="profil-pengajuan" className={card}>
              <h2 id="profil-pengajuan" className={cardTitle}>Pengajuan program</h2>
              {listError && <p role="alert" className="mt-3 text-base font-semibold text-berry">Status pengajuan belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.</p>}
              {!listError && !items && <p role="status" className="mt-3 text-base font-semibold">Memuat pengajuan…</p>}
              {items && (
                <ul className="mt-4 flex flex-col divide-y divide-line/40">
                  {programs.filter((slug) => slug !== "growthx").map((slug) => {
                    const sent = byProgram.get(slug);
                    return (
                      <li key={slug} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                        <div className="min-w-0">
                          <p className="font-brand text-[24px] leading-none tracking-normal">{formConfigs[slug].programName}</p>
                          <p className={`mt-2 text-base font-semibold ${sent ? "text-teal-deep" : "text-forest/70"}`}>
                            {sent ? `Terkirim ${dateFormat.format(new Date(sent.submitted_at))}` : "Belum diisi"}
                          </p>
                        </div>
                        {sent ? (
                          <Link to="/pengajuan" className="btn-glow inline-flex min-h-11 shrink-0 items-center rounded-md px-1 text-sm font-bold text-teal-deep underline-offset-2 hover:underline">Lihat jawaban<span className="sr-only"> {formConfigs[slug].programName}</span></Link>
                        ) : (
                          <Link to={formLink[slug]} className="group btn-glow inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-1 text-sm font-bold text-teal-deep underline-offset-2 hover:underline">Isi formulir<span className="sr-only"> {formConfigs[slug].programName}</span><CtaArrow size={14} /></Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
              {items && items.length > 0 && (
                <CtaLink to="/pengajuan" variant="berry" size="lg" fullWidth className="mt-6 text-base md:w-auto">
                  Lihat semua jawaban
                  <CtaArrow size={16} />
                </CtaLink>
              )}
            </section>
          </div>
        </div>
      </PageContainer>
    </main>
  );
}
