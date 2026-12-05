import { Heart, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { Verse as VerseType } from "@/lib/wedding";

export function Flourish() {
  return (
    <div className="flourish" aria-hidden="true">
      <span />
      <Heart size={12} strokeWidth={1.5} />
      <span />
    </div>
  );
}

export function Section({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section reveal">
      <Icon className="section-icon" size={26} strokeWidth={1.25} aria-hidden="true" />
      <h2 className="eyebrow">{title}</h2>
      <Flourish />
      {children}
    </section>
  );
}

export function Verse({ text, source }: VerseType) {
  return (
    <figure className="verse">
      <blockquote>“{text}”</blockquote>
      <figcaption className="tag">{source}</figcaption>
    </figure>
  );
}
