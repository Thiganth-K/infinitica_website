"use client";

import { useEffect, useRef } from "react";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/**
 * Giant footer wordmark that starts zoomed in ("too big") as it enters the bottom of the
 * viewport and smoothly zooms out in sync with scroll to fit cleanly inside the container.
 */
export function FooterWordmark({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let smoothP = 1;
    let raf = 0;
    let mounted = true;

    const readProgress = () => {
      if (mq.matches) return 1;
      const el = containerRef.current;
      if (!el) return 1;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY >= maxScroll - 2) return 1;

      const rect = el.getBoundingClientRect();
      const travel = Math.max(140, el.offsetHeight + 48);
      return clamp01((window.innerHeight - rect.top) / travel);
    };

    const apply = (p: number) => {
      const span = textRef.current;
      if (!span) return;
      if (mq.matches) {
        span.style.transform = "";
        span.style.opacity = "";
        return;
      }

      const eased = easeOutCubic(p);
      const scale = 1 + (1 - eased) * 1.15; // 2.15 -> 1.0 as user scrolls to the bottom
      const opacity = 0.28 + eased * 0.72;
      span.style.transform = `scale(${scale.toFixed(4)})`;
      span.style.opacity = opacity.toFixed(3);
    };

    const tick = () => {
      raf = 0;
      if (!mounted) return;
      const targetP = readProgress();

      if (mq.matches) {
        smoothP = 1;
        apply(1);
        return;
      }

      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0008) {
        smoothP = targetP;
        apply(smoothP);
        return;
      }

      smoothP += diff * 0.14;
      apply(smoothP);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    smoothP = readProgress();
    apply(smoothP);

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake, { passive: true });
    mq.addEventListener("change", wake);

    return () => {
      mounted = false;
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      mq.removeEventListener("change", wake);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="overflow-hidden border-t border-line bg-ink py-8 sm:py-12"
    >
      <div className="wrap flex justify-center">
        <span
          ref={textRef}
          className="block select-none text-center text-[clamp(2.75rem,13.4vw,11.75rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ice will-change-[transform,opacity]"
        >
          {text}
        </span>
      </div>
    </div>
  );
}
