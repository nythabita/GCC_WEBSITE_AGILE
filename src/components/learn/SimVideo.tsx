import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { simChapters, simDuration, simMentor, simQuestions } from "../../data/free-class-sim";
import { clock } from "./store";

// Video kelas gratis versi simulasi (tanpa YouTube, jadi tidak butuh perubahan CSP): slide SVG yang berganti
// per bab, pertanyaan mentor sebagai teks di bawah video, dan kontrol putar/geser/kecepatan.
// Detik yang sedang diputar dilaporkan lewat onTime supaya live chat ikut muncul sesuai waktunya.

const speeds = [1, 1.5, 2];
const serif = "EB Garamond, Georgia, serif";
const sans = "Inter, sans-serif";

function chapterAt(time: number) {
  let index = 0;
  simChapters.forEach((chapter, i) => { if (time >= chapter.t) index = i; });
  return index;
}

function Box({ x, y, w, h, size, label, on, highlight }: { x: number; y: number; w: number; h: number; size: number; label: string; on: boolean; highlight: boolean }) {
  return (
    <g opacity={on ? 1 : 0.12}>
      <rect x={x} y={y} width={w} height={h} rx={h / 5} fill={highlight ? "#ffc400" : "#fffcf7"} />
      <text x={x + w / 2} y={y + h * 0.64} textAnchor="middle" fontSize={size} fontWeight={700} fill="#193e34" fontFamily={sans}>{label}</text>
    </g>
  );
}

function Branch({ x1, y1, x2, y2, bend, on }: { x1: number; y1: number; x2: number; y2: number; bend: number; on: boolean }) {
  return <path d={`M${x1} ${y1} C${x1 + bend} ${y1},${x2 - bend} ${y2},${x2} ${y2}`} stroke="#8bddc5" strokeWidth={2} fill="none" opacity={on ? 1 : 0.12} />;
}

const gradient = (
  <defs>
    <linearGradient id="sim-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#087967" />
      <stop offset="1" stopColor="#193e34" />
    </linearGradient>
  </defs>
);

// Layar lebar (≥ md): issue tree lengkap dua tingkat.
function WideSlide({ index }: { index: number }) {
  const chapter = simChapters[index];
  const [a, b, m] = [index >= 1, index >= 2, index >= 3];
  return (
    <svg viewBox="0 0 640 360" className="hidden size-full md:block" aria-hidden="true">
      {gradient}
      <rect width="640" height="360" fill="url(#sim-bg)" />
      <text x="32" y="66" fontSize="30" fontWeight={700} fontStyle="italic" fill="#fff" fontFamily={serif}>{chapter.title}</text>
      <text x="32" y="92" fontSize="15" fill="#b6e7d6" fontFamily={sans}>{chapter.note}</text>
      <Branch x1={182} y1={210} x2={230} y2={160} bend={30} on={a} />
      <Branch x1={182} y1={210} x2={230} y2={262} bend={30} on={a} />
      <Branch x1={380} y1={160} x2={420} y2={136} bend={30} on={b} />
      <Branch x1={380} y1={160} x2={420} y2={184} bend={30} on={b} />
      <Branch x1={380} y1={262} x2={420} y2={238} bend={30} on={b} />
      <Branch x1={380} y1={262} x2={420} y2={286} bend={30} on={b} />
      <Box x={32} y={190} w={150} h={40} size={14} label="Penjualan turun" on={a} highlight={false} />
      <Box x={230} y={140} w={150} h={40} size={14} label="Jumlah pembeli" on={a} highlight={m} />
      <Box x={230} y={242} w={150} h={40} size={14} label="Belanja/pembeli" on={a} highlight={m} />
      <Box x={420} y={116} w={130} h={40} size={14} label="Pembeli baru" on={b} highlight={false} />
      <Box x={420} y={164} w={130} h={40} size={14} label="Pembeli lama" on={b} highlight={false} />
      <Box x={420} y={218} w={130} h={40} size={14} label="Harga" on={b} highlight={false} />
      <Box x={420} y={266} w={130} h={40} size={14} label="Jumlah item" on={b} highlight={false} />
      {index === 0 && (
        <>
          <text x="32" y="250" fontSize="52" fontWeight={700} fontStyle="italic" fill="#eff87d" fontFamily={serif}>Kelas gratis</text>
          <text x="32" y="284" fontSize="18" fill="#fff" fontFamily={sans}>GrowthCamp · Issue tree 101</text>
        </>
      )}
      <circle cx="592" cy="314" r="26" fill="#a74650" />
      <text x="592" y="320" textAnchor="middle" fontSize="15" fontWeight={700} fill="#fff" fontFamily={sans}>{simMentor.initials}</text>
    </svg>
  );
}

// Layar HP: satu tingkat saja, teks lebih besar supaya tetap terbaca.
function NarrowSlide({ index }: { index: number }) {
  const chapter = simChapters[index];
  const [a, b, m] = [index >= 1, index >= 2, index >= 3];
  return (
    <svg viewBox="0 0 360 203" className="size-full md:hidden" aria-hidden="true">
      {gradient}
      <rect width="360" height="203" fill="url(#sim-bg)" />
      <text x="18" y="72" fontSize="24" fontWeight={700} fontStyle="italic" fill="#fff" fontFamily={serif}>{chapter.title}</text>
      {index === 0 ? (
        <text x="18" y="120" fontSize="38" fontWeight={700} fontStyle="italic" fill="#eff87d" fontFamily={serif}>Kelas gratis</text>
      ) : (
        <>
          <Branch x1={136} y1={132} x2={172} y2={104} bend={20} on={a} />
          <Branch x1={136} y1={132} x2={172} y2={158} bend={20} on={a} />
          <Box x={18} y={116} w={118} h={32} size={13} label="Penjualan turun" on={a} highlight={false} />
          <Box x={172} y={88} w={128} h={32} size={13} label={b ? "Pembeli baru/lama" : "Jumlah pembeli"} on={a} highlight={m} />
          <Box x={172} y={142} w={128} h={32} size={13} label={b ? "Harga × item" : "Belanja/pembeli"} on={a} highlight={m} />
        </>
      )}
      <circle cx="334" cy="34" r="16" fill="#a74650" />
      <text x="334" y="39" textAnchor="middle" fontSize="12" fontWeight={700} fill="#fff" fontFamily={sans}>{simMentor.initials}</text>
    </svg>
  );
}

export default function SimVideo({ onTime }: { onTime: (time: number) => void }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => { onTime(time); }, [time, onTime]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTime((current) => {
        const next = Math.min(simDuration, current + 0.25 * speed);
        if (next >= simDuration) setPlaying(false);
        return next;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const toggle = () => {
    if (!playing && time >= simDuration) setTime(0);
    setPlaying(!playing);
  };
  const index = chapterAt(time);
  const question = simQuestions.find((q) => time >= q.from && time < q.to);

  return (
    <div className="overflow-hidden rounded-2xl bg-forest">
      <div className="relative aspect-video cursor-pointer" onClick={toggle}>
        <WideSlide index={index} />
        <NarrowSlide index={index} />
        {!playing && (
          <span aria-hidden="true" className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-berry text-white shadow-[0_0_40px_8px_rgba(255,231,153,.6)] md:size-[76px]">
            <Play size={28} className="ml-1 fill-current" />
          </span>
        )}
        {question && (
          <p className="absolute bottom-[5%] left-[3%] right-[13%] rounded-md bg-black/75 px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-white md:text-base">
            <b className="text-sun">{simMentor.name.split(" ")[0]}:</b> {question.text}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 bg-[#0f2a23] px-2.5 py-1.5 text-white">
        <button type="button" onClick={toggle} aria-label={playing ? "Jeda" : "Putar"} className="flex size-11 items-center justify-center rounded-lg hover:bg-white/10">
          {playing ? <Pause size={18} className="fill-current" /> : <Play size={18} className="fill-current" />}
        </button>
        <span className="text-[13px] tabular-nums">{clock(time)} / {clock(simDuration)}</span>
        <input type="range" min={0} max={simDuration} step={1} value={Math.floor(time)} onChange={(event) => setTime(Number(event.target.value))} aria-label="Posisi video" className="h-6 min-w-0 flex-1 accent-brand-green" />
        <button type="button" onClick={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])} aria-label="Kecepatan" className="flex h-11 min-w-11 items-center justify-center rounded-lg text-sm font-bold hover:bg-white/10">{speed}x</button>
      </div>
    </div>
  );
}
