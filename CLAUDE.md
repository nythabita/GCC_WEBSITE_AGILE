# CLAUDE.md

Panduan untuk Claude Code saat membantu kontributor repo ini. Baca juga `CONTRIBUTING.md` (aturan lengkap) dan `README.md`.

## Prinsip

- Jangan push ke `main`. Kerja di branch (`feature/...` atau `fix/...`) dan buka PR; naya yang review dan merge.
- Buat perubahan sekecil dan sefokus mungkin. Jangan refactor, reformat, atau rapihin file di luar tugas.
- Jangan mengarang command atau struktur folder. Cek `package.json` dan isi repo dulu.
- Sebelum mulai: `git fetch origin` dan pastikan branch sudah sync dengan `origin/main`.

## Stack dan command

React 19, TypeScript, Vite, Tailwind CSS 4, `react-router`, Supabase. Node 24.12+.

```sh
npm ci && npm --prefix backend ci
npm run dev            # dev server
npm test               # test backend (PGlite)
npm run check:backend  # typecheck backend
npm run lint           # oxlint
npm run build          # tsc -b + vite build + prerender meta
npm run test:browser   # Playwright (butuh: npx playwright install chromium)
```

Jalankan test, check:backend, lint, dan build sebelum menyatakan pekerjaan selesai.

## Jangan ubah tanpa persetujuan eksplisit dari naya

- `src/auth/`, `src/lib/supabase.ts`, `src/lib/gcc-api.ts` (login dan akses Supabase)
- `backend/*.sql`, `shared/*` dan `src/data/forms/*` (schema, RLS, kontrak form)
- `backend/forms.generated.sql` (hasil generate, jangan edit manual; pakai `npm run schema:generate`)
- `.env*`, `vercel.json`, `.github/workflows/`, `package.json`, `package-lock.json` (jangan tambah/upgrade dependency)
- Jangan pernah menulis secret, service-role key, atau token ke file, log, atau PR.
- Jangan menambah pembayaran, scoring, unggah file, atau panel admin.

## Konvensi

- Nama folder/file case-sensitive (mis. `src/components/UI/`); CSS aktif `src/styles/global.css`.
- Konten statis di `src/data/`; halaman di `src/pages/`; komponen per area di `src/components/`.
- Ikuti `docs/design.md` untuk warna dan font; jangan buat token baru.
- Teks UI berbahasa Indonesia; identifier dalam bahasa Inggris.
- TypeScript ketat: tidak boleh ada variabel/parameter tak terpakai.

## Saat menjawab user

Pakai bahasa Indonesia santai, istilah kode tetap bahasa Inggris. Jika permintaan menyentuh area berisiko di atas, berhenti dan konfirmasi dulu.
