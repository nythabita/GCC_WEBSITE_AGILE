# Panduan Kontributor

Halo! Makasih udah mau bantu adjust website GCC. Panduan ini singkat aja, tujuannya biar kerjaan kita nyambung dan kode yang udah jalan nggak rusak. Kalau ragu, **tanya naya dulu sebelum ngoding**.

## 1. Aturan emas

1. **Jangan push langsung ke `main`.** Semua perubahan lewat branch + Pull Request (PR).
2. **Naya yang review dan merge.** Jangan merge PR sendiri.
3. **Satu PR = satu hal kecil.** PR kecil lebih cepat di-review dan lebih aman.
4. **Sering sync dengan `main`** (lihat bagian 4) supaya nggak kerja jauh dari versi naya.
5. **Jangan sentuh area berisiko** (bagian 5) tanpa ngomong ke naya dulu.

## 2. Setup lokal

Butuh Node.js **24.12+** dan npm (sesuai `engines` di `package.json`).

```sh
git clone https://github.com/nythabita/gcc_website_agile
cd gcc_website_agile
npm ci
npm --prefix backend ci
```

Salin `.env.example` jadi `.env.local`. Isinya cuma URL dan publishable key Supabase. **Jangan pernah** isi secret / service-role key di variabel `VITE_*` atau di file yang di-commit. File `.env*` (selain `.env.example`) sudah di-ignore Git.

Jalanin web:

```sh
npm run dev
```

## 3. Alur kerja (branch → PR)

```sh
git checkout main
git pull origin main
git checkout -b feature/nama-singkat   # contoh: feature/about-copy, fix/navbar-mobile
# ... ngoding, commit kecil-kecil ...
git push -u origin feature/nama-singkat
```

Lalu buka PR ke `main` di GitHub, tulis singkat: apa yang berubah, kenapa, dan (kalau ngubah tampilan) tempel screenshot. Tunggu review naya. Kalau diminta revisi, push commit baru ke branch yang sama.

CI (`.github/workflows/verify.yml`) otomatis jalan di setiap PR: test, check backend, lint, build, dan test browser. **PR yang CI-nya merah jangan di-merge.**

## 4. Sync sering sama naya

Sebelum mulai kerja, dan minimal sekali sehari selama branch masih hidup:

```sh
git fetch origin
git merge origin/main     # atau: git rebase origin/main
```

Kalau ada conflict, selesaikan di branch kamu (bukan di `main`). Bingung? Stop dulu dan kabarin naya. Jangan asal pilih "accept all". Jangan `git push --force` ke branch orang lain atau ke `main`.

Tips biar jarang conflict: jangan reformat/rapihin file yang bukan bagian tugasmu, dan kasih tau naya file apa yang lagi kamu kerjain biar nggak tabrakan.

## 5. Area berisiko (tanya naya dulu)

| Lokasi | Kenapa berisiko |
| --- | --- |
| `src/auth/`, `src/lib/supabase.ts`, `src/lib/gcc-api.ts` | Login Google, session, dan transport ke Supabase |
| `backend/*.sql`, `backend/update.ts`, `backend/smoke.ts` | Schema database, RLS, dan akses data. Perubahan harus lewat migration, bukan edit asal |
| `shared/` (`forms.ts`, `form-types.ts`, `homepage*.ts`) | Kontrak yang dipakai bareng frontend **dan** backend |
| `src/data/forms/*` | Pertanyaan form. Kalau berubah setelah launch, butuh versi kontrak + migration baru (lihat `backend/README.md`) |
| `backend/forms.generated.sql` | File hasil generate (`npm run schema:generate`), jangan diedit manual |
| `.env*`, secret, key apa pun | Jangan pernah di-commit atau ditempel di PR, screenshot, atau chat |
| `vercel.json`, `.github/workflows/`, `package.json`, `package-lock.json` | Deploy, CI, dan dependency. Jangan nambah/upgrade dependency tanpa izin |

Selain itu, sesuai `README.md`: jangan menambah pembayaran, scoring, unggah file, atau panel admin tanpa scope yang disepakati.

Aman untuk diutak-atik (tetap lewat PR): teks dan konten di `src/data/*-content.ts`, tampilan di `src/pages/` dan `src/components/`, styling, dan aset gambar.

## 6. Konvensi kode (yang ada di repo)

- Stack: React 19 + TypeScript + Vite + Tailwind CSS 4, routing pakai `react-router`.
- Entry CSS aktif: `src/styles/global.css`.
- **Huruf besar/kecil nama folder/file harus persis**, termasuk `src/components/UI/`. Di Linux (CI) `ui/` dan `UI/` itu beda, jadi import bisa gagal di CI walau jalan di laptop kamu.
- Halaman di `src/pages/` dinamai `NamaPage.tsx`; komponen dikelompokkan per area di `src/components/`.
- Konten statis taruh di `src/data/`, jangan hardcode panjang di komponen.
- TypeScript ketat: variabel/parameter yang tidak dipakai bikin build gagal (`noUnusedLocals`, `noUnusedParameters`).
- Lint pakai `oxlint` (aturan hooks React harus lolos).
- Tampilan ngikutin `docs/design.md` (warna brand, font, dll). Jangan bikin warna atau font baru sendiri.
- Teks UI dan dokumentasi di repo ini berbahasa Indonesia; nama variabel/fungsi pakai bahasa Inggris.
- Perubahan konten homepage: lihat `backend/README.md`. Status `approved` hanya boleh setelah PO menyetujui teks.

## 7. Checklist sebelum buka PR

Jalanin dari root repo dan pastikan semuanya lolos (ini sama dengan yang dicek CI):

```sh
npm test
npm run check:backend
npm run lint
npm run build
```

Test browser (butuh sekali install Chromium; hentikan `npm run dev` dulu karena port 5173 dipakai bersama):

```sh
npx playwright install chromium
npm run test:browser
```

Terus cek manual:

- [ ] Branch dibuat dari `main` terbaru dan sudah di-sync
- [ ] Sudah dicoba di browser (desktop **dan** mobile)
- [ ] Tidak ada secret, `.env`, atau file sampah (`dist/`, `node_modules/`) ikut ke-commit
- [ ] Tidak menyentuh area berisiko, atau sudah dapat izin naya
- [ ] PR kecil, fokus satu hal, ada deskripsi + screenshot kalau ngubah tampilan

## 8. Referensi

- [README.md](README.md): gambaran umum dan struktur folder
- [docs/design.md](docs/design.md): desain dan brand
- [docs/BACKEND_SETUP.md](docs/BACKEND_SETUP.md): setup Supabase dan Google OAuth
- [backend/README.md](backend/README.md): database dan maintenance konten
