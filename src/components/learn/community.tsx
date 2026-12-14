import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { Flag, Star } from "lucide-react";
import { buttonStyles } from "../UI/button-styles";
import { sampleReviews } from "../../data/learn-community-content";
import { formatAverage, formatDate, newestFirst, ratingStats, TEXT_LIMIT, useViewer, visible, type Post } from "./store";

// Bagian bersama untuk ulasan alumni (halaman arsip) dan komentar kelas gratis (Learn).

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const rounded = Math.round(value);
  return (
    <span className="inline-flex gap-0.5 align-middle" role="img" aria-label={`${formatAverage(value)} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={size} aria-hidden="true" className={star <= rounded ? "fill-sun text-sun" : "fill-mist text-mist"} />
      ))}
    </span>
  );
}

export function LoginPrompt({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="rounded-2xl border border-dashed border-forest/30 bg-white/60 p-4">
      <p className="text-[15px] font-semibold text-forest">{children}</p>
      <p className="mt-1 text-sm text-forest/75">Masuk dulu pakai akun Google kamu.</p>
      <Link to={`/login?next=${encodeURIComponent(pathname)}`} className={buttonStyles({ variant: "berry", size: "sm", className: "mt-3 text-sm" })}>
        Masuk dengan Google
      </Link>
    </div>
  );
}

export function ReportButton({ post, onReport }: { post: Post; onReport: (id: string, userId: string) => void }) {
  const viewer = useViewer();
  if (!viewer || viewer.id === post.authorId) return null;
  const done = post.reportedBy.includes(viewer.id);
  return (
    <button
      type="button"
      disabled={done}
      onClick={() => onReport(post.id, viewer.id)}
      aria-label={done ? "Sudah kamu laporkan" : "Laporkan"}
      title={done ? "Sudah kamu laporkan" : "Laporkan"}
      className="btn-glow -ml-3 inline-flex size-11 items-center justify-center rounded-lg text-forest/55 hover:bg-blush hover:text-berry disabled:text-berry"
    >
      <Flag size={16} aria-hidden="true" className={done ? "fill-current" : ""} />
    </button>
  );
}

// AC 2: komentar kosong tidak bisa dikirim, maksimal 500 karakter.
export function TextForm({ label, placeholder, submitLabel, needsRating = false, onSubmit }: {
  label: string;
  placeholder: string;
  submitLabel: string;
  needsRating?: boolean;
  onSubmit: (text: string, rating: number) => void;
}) {
  const id = useId();
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const ready = text.trim().length > 0 && text.length <= TEXT_LIMIT && (!needsRating || rating > 0);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!ready) return;
    onSubmit(text.trim(), rating);
    setText("");
    setRating(0);
  };
  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-4">
      {needsRating && (
        <fieldset>
          <legend className="text-sm font-semibold text-forest/75">Rating kamu</legend>
          <div className="-ml-2 flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} type="button" aria-pressed={star === rating} aria-label={`${star} bintang`} onClick={() => setRating(star)} className="inline-flex size-11 items-center justify-center">
                <Star size={26} aria-hidden="true" className={star <= rating ? "fill-sun text-sun" : "fill-mist text-mist"} />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <label htmlFor={id} className="text-sm font-semibold text-forest/75">{label}</label>
      <textarea
        id={id}
        value={text}
        maxLength={TEXT_LIMIT}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        rows={3}
        className="mt-1 block w-full resize-y rounded-lg border border-line bg-white p-3 text-base text-forest"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className={`text-sm tabular-nums ${text.length >= TEXT_LIMIT ? "font-bold text-berry" : "text-forest/70"}`}>{text.length}/{TEXT_LIMIT}</span>
        <button type="submit" disabled={!ready} className={buttonStyles({ variant: "berry", size: "sm", className: "text-sm" })}>{submitLabel}</button>
      </div>
    </form>
  );
}

export function RatingSummary({ posts }: { posts: Post[] }) {
  const { count, average, distribution } = ratingStats(visible(posts));
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-2xl bg-white p-4">
      <div>
        <p className="font-display text-5xl font-bold italic leading-none text-forest">{count ? formatAverage(average) : "–"}</p>
        <Stars value={average} />
        <p className="text-sm font-semibold text-forest/75">{count} ulasan</p>
      </div>
      <ul className="grid gap-1" aria-label="Sebaran rating">
        {distribution.map(({ star, count: n }) => (
          <li key={star} className="grid grid-cols-[28px_minmax(0,1fr)_20px] items-center gap-2 text-sm font-semibold text-forest">
            <span>{star}★</span>
            <span className="h-2 overflow-hidden rounded-full bg-mint"><span className="block h-full bg-sun" style={{ width: `${count ? (n / count) * 100 : 0}%` }} /></span>
            <span>{n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// AC 3 & 4: terbaru dulu dengan nama dan tanggal; kosong = empty state + contoh berlabel.
export function ReviewList({ posts, onReport }: { posts: Post[]; onReport: (id: string, userId: string) => void }) {
  const shown = newestFirst(visible(posts));
  if (!shown.length) {
    return (
      <div>
        <div className="rounded-2xl bg-paper-soft p-4 text-center">
          <p className="font-semibold text-forest">Belum ada ulasan untuk batch ini</p>
          <p className="text-sm text-forest/75">Alumni batch ini, jadilah yang pertama berbagi pengalaman.</p>
        </div>
        <p className="mt-3 text-sm font-semibold text-forest/70">Di bawah ini contoh tampilan ulasan. Ini bukan ulasan asli dan tidak dihitung ke rata-rata.</p>
        <ul>{sampleReviews.map((review) => <ReviewItem key={review.id} name={review.name} date={review.createdAt} rating={review.rating} text={review.text} sample />)}</ul>
      </div>
    );
  }
  return <ul>{shown.map((post) => <ReviewItem key={post.id} name={post.name} date={post.createdAt} rating={post.rating} text={post.text} action={<ReportButton post={post} onReport={onReport} />} />)}</ul>;
}

function ReviewItem({ name, date, rating, text, sample = false, action }: { name: string; date: string; rating?: number; text: string; sample?: boolean; action?: ReactNode }) {
  return (
    <li className="border-t border-sage py-4 first:border-t-2 first:border-teal-deep">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <b className="text-sm text-forest">{name}</b>
        {sample && <span className="rounded-full bg-sun-soft px-2.5 text-xs font-bold text-forest">Contoh</span>}
        <span className="text-[13px] text-forest/70">{formatDate(date)}</span>
      </div>
      {rating ? <Stars value={rating} /> : null}
      <p className="mt-1 whitespace-pre-wrap break-words text-[15px] font-medium text-forest">{text}</p>
      {action}
    </li>
  );
}
