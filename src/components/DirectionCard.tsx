import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type DirectionCardProps = {
  title: string;
  text: string;
  visualClass: string;
  image: string;
  icon: LucideIcon;
};

export default function DirectionCard({ title, text, visualClass, image, icon: Icon }: DirectionCardProps) {
  return (
    <article className="group overflow-hidden rounded-[8px] bg-surface shadow-theme">
      <div className={`agro-visual ${visualClass}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="transition duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-4 left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1e4b2b]">
          <Icon size={24} />
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-primary text-xl font-extrabold">{title}</h3>
          <ArrowUpRight className="mt-1 shrink-0 text-[var(--color-accent-strong)] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <p className="text-muted mt-3 leading-7">{text}</p>
      </div>
    </article>
  );
}
