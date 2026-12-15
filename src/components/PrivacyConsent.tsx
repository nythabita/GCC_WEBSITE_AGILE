import { useState, type ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

export default function PrivacyConsent({ children, onContinue }: { children: ReactNode; onContinue: () => Promise<void> }) {
  const [invalid, setInvalid] = useState(false);

  return (
    <form className="mt-5 space-y-4" noValidate onSubmit={(event) => {
      event.preventDefault();
      if (!new FormData(event.currentTarget).has("consent")) {
        setInvalid(true);
        event.currentTarget.querySelector("input")?.focus();
        return;
      }
      void onContinue();
    }}>
      <div className="rounded-2xl bg-paper p-4 text-sm leading-5">
        <p className="mb-2 flex items-center gap-2 font-semibold"><ShieldCheck aria-hidden size={20} />Data akun Anda</p>
        <p>Saat pertama masuk, GCC membuat akun dari nama dan email Google Anda. Keduanya membantu mengisi formulir pengajuan. Foto Google, jika tersedia, tampil di profil.</p>
        <p className="mt-2">Google mengelola kata sandi Anda. GCC tidak menerimanya.</p>
        <p className="mt-2 font-semibold">Kebijakan ini masih berupa draf untuk ditinjau pengelola GCC.</p>
      </div>
      <div className="flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required aria-invalid={invalid}
          aria-describedby={invalid ? "consent-error" : undefined} onChange={() => setInvalid(false)}
          className="mt-1 size-5 shrink-0 accent-teal-deep" />
        <label htmlFor="consent">Saya telah membaca dan menyetujui{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-deep underline underline-offset-2">
            Kebijakan Privasi<span className="sr-only"> (buka tab baru)</span>
          </a> GCC.
        </label>
      </div>
      {invalid && <p id="consent-error" role="alert" className="font-medium text-berry">Silakan setujui Kebijakan Privasi untuk melanjutkan pendaftaran atau masuk.</p>}
      {children}
    </form>
  );
}
