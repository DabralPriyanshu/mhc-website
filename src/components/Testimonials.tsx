import { Quote } from "lucide-react";
import { Stars } from "./ui";
import { testimonials } from "@/lib/testimonials";

function Card({ t }: { t: (typeof testimonials)[number] }) {
  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <figure className="relative flex w-[300px] shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:w-[360px]">
      <Quote className="absolute right-5 top-5 size-8 text-white/10" />
      <Stars rating={t.rating} />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/85">“{t.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-teal to-brand-blue text-sm font-bold text-white">
          {initials}
        </span>
        <span>
          <span className="block text-sm font-bold text-white">{t.name}</span>
          <span className="block text-xs text-white/50">{t.place}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialMarquee() {
  const row = [...testimonials, ...testimonials];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-5 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  );
}
