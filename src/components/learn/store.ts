import { useCallback, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { googleIdentity } from "../../auth/google-identity";

// Sementara: data ulasan, chat, dan komentar disimpan di localStorage browser ini saja, jadi pengunjung lain
// belum bisa melihatnya. TODO(backend): ganti dengan tabel Supabase (reviews, review_reports, class_chat,
// class_comments) + RLS setelah skemanya disetujui Naya. Bentuk data di bawah sudah disiapkan untuk itu.

export const REPORT_LIMIT = 3; // AC 5: otomatis disembunyikan setelah 3 laporan.
export const TEXT_LIMIT = 500; // AC 2: maksimal 500 karakter.

export type Post = {
  id: string;
  authorId: string;
  name: string;
  text: string;
  createdAt: string;
  rating?: number; // ulasan: 1–5
  t?: number; // chat: detik video
  reportedBy: string[];
  hidden: boolean;
};

export const readPosts = (key: string): Post[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? (value as Post[]) : [];
  } catch {
    return [];
  }
};

export const reviewsKey = (batchId: string) => `reviews:${batchId}`;
export const readReviews = (batchId: string) => readPosts(`gcc:${reviewsKey(batchId)}`);

export function usePosts(key: string) {
  const storageKey = `gcc:${key}`;
  const [posts, setPosts] = useState<Post[]>(() => readPosts(storageKey));

  const update = useCallback((change: (current: Post[]) => Post[]) => {
    setPosts((current) => {
      const next = change(current);
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* storage penuh atau diblokir: tetap jalan di memori */ }
      return next;
    });
  }, [storageKey]);

  const add = useCallback((post: Omit<Post, "id" | "createdAt" | "reportedBy" | "hidden">) => {
    update((current) => [...current, { ...post, id: crypto.randomUUID(), createdAt: new Date().toISOString(), reportedBy: [], hidden: false }]);
  }, [update]);

  // Satu akun hanya bisa melapor sekali per komentar; laporan ke-3 menyembunyikannya.
  const report = useCallback((id: string, userId: string) => {
    update((current) => current.map((post) => {
      if (post.id !== id || post.reportedBy.includes(userId)) return post;
      const reportedBy = [...post.reportedBy, userId];
      return { ...post, reportedBy, hidden: reportedBy.length >= REPORT_LIMIT };
    }));
  }, [update]);

  return { posts, add, report };
}

export const visible = (posts: Post[]) => posts.filter((post) => !post.hidden);
export const newestFirst = (posts: Post[]) => [...posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export function ratingStats(posts: Pick<Post, "rating">[]) {
  const rated = posts.filter((post) => post.rating);
  const total = rated.reduce((sum, post) => sum + (post.rating ?? 0), 0);
  return {
    count: rated.length,
    average: rated.length ? total / rated.length : 0,
    distribution: [5, 4, 3, 2, 1].map((star) => ({ star, count: rated.filter((post) => post.rating === star).length })),
  };
}

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
export const formatAverage = (value: number) => value.toFixed(1).replace(".", ",");
export const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

// Akun yang sedang login (Google lewat Supabase), atau null.
export function useViewer() {
  const { session } = useAuth();
  if (!session) return null;
  const { name, email } = googleIdentity(session);
  return { id: session.user.id, name: name || email.split("@")[0] || "Peserta" };
}
