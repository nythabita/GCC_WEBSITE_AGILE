import { Link } from "react-router";
import { ChevronLeft } from "lucide-react";

// Shared bits of the GrowthWork pages (listing detail, application form).

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="btn-glow inline-flex min-h-11 items-center gap-1 rounded-md pr-1 text-sm font-bold text-teal-deep">
      <ChevronLeft size={18} aria-hidden="true" />
      {label}
    </Link>
  );
}

export function JobNotFound() {
  return (
    <main className="bg-[linear-gradient(to_bottom,#fff,var(--color-mint-wash))]">
      <div className="mx-auto w-full max-w-3xl px-6 py-16 md:px-8">
        <BackLink to="/apply/growthwork" label="Kembali ke GrowthWork" />
        <h1 className="mt-6 text-xl font-bold text-nav-ink">Loker tidak ditemukan</h1>
        <p className="mt-2 text-sm text-[#35574e]">Loker ini mungkin sudah ditutup. Lihat loker lain di GrowthWork.</p>
      </div>
    </main>
  );
}
