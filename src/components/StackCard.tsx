"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * One card in the home page scroll stack. Cards are sticky siblings: each pins once it has been
 * read (a tall card pins by its bottom edge, a short one by its top), and the next card slides up
 * over it while this one shrinks back and dims in step with the scroll.
 */
export function StackCard({ children, first = false }: { children: React.ReactNode; first?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    const card = inner.current;
    const dim = shade.current;
    if (!el || !card || !dim) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = Math.min(0, vh - el.offsetHeight);
      el.style.top = `${top}px`;
      // Shrink towards the part of the card that is on screen while it is pinned.
      card.style.transformOrigin = `50% ${vh * 0.35 - top}px`;
      const next = el.nextElementSibling;
      if (!next) return;
      const box = next.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - box.top / vh)); // 0 → next card just below, 1 → at the top
      const motion = p > 0 && !reduce.matches;
      // Cleared at rest so the card never gains a transform (which would affect fixed descendants).
      card.style.transform = motion ? `scale(${1 - 0.1 * p})` : "";
      // Dim with an overlay, not opacity, so cards further back never show through.
      dim.style.opacity = motion ? String(0.65 * p) : "0";
      // Fully covered: skip painting it.
      el.style.visibility = box.top <= 1 && box.bottom >= vh - 1 ? "hidden" : "";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={outer} className="sticky top-0">
      <div
        ref={inner}
        className={cn(
          "relative overflow-clip bg-ink",
          !first && "rounded-t-[2rem] border-t border-line-strong shadow-[0_-30px_60px_rgb(0_0_0/0.65)]",
        )}
      >
        {children}
        <div ref={shade} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </div>
    </div>
  );
}
