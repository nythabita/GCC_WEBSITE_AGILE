import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { freeClass } from "../../data/learn-community-content";
import { simChat, simMentor } from "../../data/free-class-sim";
import SimVideo from "./SimVideo";
import { LoginPrompt, ReportButton, TextForm } from "./community";
import { clock, formatDate, newestFirst, usePosts, useViewer, visible } from "./store";

// Kelas gratis: video YouTube + live chat replay ala YouTube (chat muncul saat video sampai di detiknya) + komentar.
// Selama `freeClass.youtubeId` kosong, dipakai video simulasi (SimVideo) beserta chat contohnya. Embed YouTube asli
// baru jalan di production setelah CSP di vercel.json mengizinkan youtube.com (area berisiko, perlu OK Naya).

type YTPlayer = { getCurrentTime: () => number; destroy: () => void };
type YTApi = { Player: new (element: HTMLElement, options: { videoId: string; host?: string; playerVars?: Record<string, number | string> }) => YTPlayer };
declare global {
  interface Window { YT?: YTApi; onYouTubeIframeAPIReady?: () => void }
}

let apiPromise: Promise<YTApi> | undefined;
function loadYouTubeApi() {
  apiPromise ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT as YTApi);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
  return apiPromise;
}

// Melaporkan detik video yang sedang diputar, untuk menampilkan chat yang sesuai.
function useYouTube(videoId: string) {
  const host = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  useEffect(() => {
    if (!videoId || !host.current) return;
    let player: YTPlayer | undefined;
    let timer = 0;
    let cancelled = false;
    void loadYouTubeApi().then((YT) => {
      if (cancelled || !host.current) return;
      player = new YT.Player(host.current, { videoId, host: "https://www.youtube-nocookie.com", playerVars: { rel: 0, playsinline: 1 } });
      timer = window.setInterval(() => setTime(player?.getCurrentTime?.() ?? 0), 500);
    });
    return () => { cancelled = true; window.clearInterval(timer); player?.destroy(); };
  }, [videoId]);
  return { host, time };
}

export default function FreeClass() {
  const viewer = useViewer();
  const youtube = useYouTube(freeClass.youtubeId);
  const [simTime, setSimTime] = useState(0);
  const onSimTime = useCallback((t: number) => setSimTime(t), []);
  const simulated = !freeClass.youtubeId;
  const { host } = youtube;
  const time = simulated ? simTime : youtube.time;
  const chat = usePosts("free-class-chat");
  const comments = usePosts("free-class-comments");
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);

  // Chat contoh hanya cocok dengan video simulasi, jadi ikut hilang begitu video YouTube asli dipasang.
  const samples = simulated ? simChat.map((item, index) => ({ id: `sim-${index}`, ...item })) : [];
  const shown = [...samples, ...visible(chat.posts).map((post) => ({ id: post.id, t: post.t ?? 0, name: post.name, text: post.text, mentor: false }))]
    .filter((item) => item.t <= time)
    .sort((a, b) => a.t - b.t)
    .slice(-80);

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }); }, [shown.length]);

  const sendChat = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!viewer || !text) return;
    chat.add({ authorId: viewer.id, name: viewer.name, text: text.slice(0, 200), t: Math.floor(time) });
    setDraft("");
  };

  return (
    <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:items-start">
      <div>
        {simulated ? (
          <SimVideo onTime={onSimTime} />
        ) : (
          <div className="aspect-video overflow-hidden rounded-2xl bg-forest"><div ref={host} className="size-full" /></div>
        )}
        <h3 className="mt-3 text-base font-bold text-forest md:text-lg">{freeClass.title}</h3>
        <div className="mt-2 flex items-center gap-3">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-berry text-xs font-bold text-white">{simulated ? simMentor.initials : "GC"}</span>
          <p className="text-sm leading-tight"><b className="font-semibold text-forest">{simulated ? simMentor.name : freeClass.mentor}</b><br /><span className="text-forest/70">{simulated ? simMentor.role : "GrowthCamp"}</span></p>
        </div>
      </div>

      <aside aria-label="Live chat" className="flex h-[380px] flex-col overflow-hidden rounded-xl border border-black/10 bg-white lg:row-span-2 lg:h-[560px]">
        <p className="border-b border-black/10 px-4 py-2.5 text-[15px] font-semibold text-forest">Live chat</p>
        <div ref={list} className="flex-1 overflow-y-auto py-2" aria-live="polite">
          {shown.length ? shown.map((item) => (
            <div key={item.id} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-2 px-4 py-1 text-[13px] leading-snug ${item.mentor ? "bg-[#fff8e1]" : ""}`}>
              <span className="pt-px tabular-nums text-black/40">{clock(item.t)}</span>
              <p className="text-black/80">
                <b className={`mr-1 font-medium ${item.mentor ? "rounded-sm bg-sun px-1 font-bold text-forest" : "text-black/55"}`}>{item.name}</b>
                {item.text}
              </p>
            </div>
          )) : <p className="px-4 py-3 text-sm text-forest/70">Chat akan muncul di sini saat video diputar.</p>}
        </div>
        <div className="border-t border-black/10 p-3">
          {viewer ? (
            <form onSubmit={sendChat} className="flex items-center gap-2">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={200} placeholder="Chat..." aria-label="Tulis chat" className="min-w-0 flex-1 border-0 border-b border-black/20 bg-transparent px-0.5 py-2 text-base text-forest focus:border-teal-deep focus:outline-none" />
              <button type="submit" aria-label="Kirim chat" className="btn-glow inline-flex size-11 items-center justify-center rounded-lg text-teal-deep"><Send size={20} aria-hidden="true" /></button>
            </form>
          ) : <LoginPrompt>Mau ikut chat?</LoginPrompt>}
        </div>
      </aside>

      <section aria-labelledby="free-class-comments" className="mt-2">
        <h3 id="free-class-comments" className="text-[17px] font-bold text-forest md:text-lg">Komentar</h3>
        <div className="mt-3">
          {viewer ? (
            <TextForm label="Tambahkan komentar" placeholder="Tanya atau tanggapi materi..." submitLabel="Komentar" onSubmit={(text) => comments.add({ authorId: viewer.id, name: viewer.name, text })} />
          ) : <LoginPrompt>Mau ikut diskusi?</LoginPrompt>}
        </div>
        <ul className="mt-4">
          {newestFirst(visible(comments.posts)).map((post) => (
            <li key={post.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-2.5">
              <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-mint text-sm font-bold text-teal-deep">{post.name[0]}</span>
              <div>
                <p className="text-sm"><b className="font-semibold text-forest">{post.name}</b> <span className="text-[13px] text-forest/70">{formatDate(post.createdAt)}</span></p>
                <p className="whitespace-pre-wrap break-words text-[15px] font-medium text-forest">{post.text}</p>
                <ReportButton post={post} onReport={comments.report} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
