import { ArrowRight, Award, BookOpen, BriefcaseBusiness, Compass } from "lucide-react";
import DetailButton from "../UI/detail-button";

const steps = [
  { icon: BookOpen, title: "Belajar", text: "Latih cara berpikir terstruktur dan pemecahan masalah lewat studi kasus di GrowthCamp." },
  { icon: BriefcaseBusiness, title: "Growth Work", featured: true, text: "Lamar proyek nyata di GrowthWork (sebelumnya GrowthX). Gunakan pengalaman proyek untuk memperkuat portofoliomu." },
  { icon: Award, title: "Badge", text: "Badge digital direncanakan sebagai pengakuan atas keterampilanmu. Bentuk dan syarat penerbitannya masih disusun." },
  { icon: Compass, title: "Peluang Kerja", text: "Gunakan portofolio untuk menunjukkan cara kamu menyelesaikan masalah saat melamar pekerjaan." },
];

export default function WhyGcc() {
  return (
    <section aria-labelledby="why-gcc" className="bg-paper text-forest">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <h2 id="why-gcc" className="type-h2 text-center">Kenapa GCC?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center md:text-lg">
          Dari studi kasus hingga proyek nyata, bangun portofolio yang menunjukkan keterampilanmu kepada calon pemberi kerja.
        </p>
        <ol className="my-8 grid gap-7 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text, featured }, index) => (
            <li key={title} className={`relative rounded-3xl p-6 ${featured ? "bg-forest text-white" : "bg-white"}`}>
              <div className="flex items-center justify-between font-bold">
                <Icon aria-hidden className={`size-12 rounded-full p-3 text-forest ${featured ? "bg-citron" : "bg-paper"}`} />
                <span aria-hidden>0{index + 1}</span>
              </div>
              <h3 className="type-title mb-2 mt-4">{title}</h3>
              <p>{text}</p>
              {index < steps.length - 1 && (
                <ArrowRight aria-hidden className="absolute -bottom-6 left-1/2 size-5 -translate-x-1/2 rotate-90 text-teal-deep lg:-right-6 lg:top-1/2 lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0" />
              )}
            </li>
          ))}
        </ol>
        <p className="text-center">Peluang karier bergantung pada kompetensi, proses seleksi, dan kebutuhan masing-masing perusahaan.</p>
        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
          <DetailButton tone="berry" to="/learn" label="Jelajahi GrowthCamp" />
          <DetailButton to="/apply/growthwork" label="Jelajahi GrowthX" />
        </div>
      </div>
    </section>
  );
}
