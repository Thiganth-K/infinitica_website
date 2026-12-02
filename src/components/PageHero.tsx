import type { ProductHue } from "@/content/site";
import { Aurora } from "./Aurora";

/** Hero for inner pages: a quieter aurora fading into the Obsidian page. */
export function PageHero({
  kicker,
  title,
  lede,
  hue = "aurora",
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  hue?: ProductHue;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <Aurora hue={hue} intensity="soft" className="h-[130%]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent" />
      <div className="wrap relative">
        <p className="enter t-label text-aurora" style={{ "--i": 0 } as React.CSSProperties}>
          {kicker}
        </p>
        {/* Not animated: the title is the LCP element. */}
        <h1 className="t-title mt-5 max-w-[14ch]">
          {title}
        </h1>
        <div
          className="enter mt-8 grid gap-8 lg:grid-cols-[minmax(0,38rem)_1fr] lg:items-end"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <p className="t-lead text-mist">{lede}</p>
          {children && <div className="flex flex-wrap gap-3 lg:justify-end">{children}</div>}
        </div>
      </div>
    </section>
  );
}
