"use client";

import { forwardRef, useEffect, useRef } from "react";
import Image from "next/image";
import { pillars } from "@/content/site";
import { TextLink } from "./ButtonLink";
import CrystalizedBall from "./CrystalizedBall";
import { cn } from "@/lib/cn";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const smoothstep = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

/** Computes orb X fraction (0 = left half, 1 = right half) from scroll progress [0..1]. */
function orbPositionAt(p: number) {
  if (p <= 0.2) return 1;
  if (p < 0.44) return 1 - smoothstep((p - 0.2) / 0.24);
  if (p <= 0.56) return 0;
  if (p < 0.8) return smoothstep((p - 0.56) / 0.24);
  return 1;
}

/**
 * Continuous in/out curve for a scroll stage:
 * - Scrolling down: enters from +offset -> 0, exits from 0 -> -offset (moves up & fades).
 * - Scrolling up: reverses seamlessly (-offset -> 0 on re-entry, 0 -> +offset on exit).
 */
function stageMotion(
  p: number,
  enterStart: number,
  enterEnd: number,
  exitStart: number,
  exitEnd: number,
  travelPx = 56,
) {
  if (enterEnd > enterStart && p < enterEnd) {
    if (p <= enterStart) return { opacity: 0, y: travelPx };
    const t = smoothstep((p - enterStart) / (enterEnd - enterStart));
    return { opacity: t, y: travelPx * (1 - t) };
  }
  if (exitEnd > exitStart && p > exitStart) {
    if (p >= exitEnd) return { opacity: 0, y: -travelPx };
    const t = smoothstep((p - exitStart) / (exitEnd - exitStart));
    return { opacity: 1 - t, y: -travelPx * t };
  }
  return { opacity: 1, y: 0 };
}

function applyPanelMotion(
  el: HTMLElement | null,
  motion: { opacity: number; y: number } | null,
  cards: (HTMLElement | null)[] = [],
) {
  if (!el) return;
  if (!motion) {
    el.style.opacity = "";
    el.style.transform = "";
    el.style.pointerEvents = "";
    cards.forEach((card) => {
      if (!card) return;
      card.style.transform = "";
    });
    return;
  }

  el.style.opacity = motion.opacity.toFixed(3);
  el.style.transform = `translate3d(0, ${motion.y.toFixed(1)}px, 0)`;
  el.style.pointerEvents = motion.opacity > 0.25 ? "auto" : "none";

  // Subtle cascading parallax between cards while moving in or out.
  cards.forEach((card, idx) => {
    if (!card) return;
    const extra = motion.y * (idx * 0.16);
    card.style.transform = Math.abs(extra) > 0.1 ? `translate3d(0, ${extra.toFixed(1)}px, 0)` : "";
  });
}

type PillarColumnProps = {
  pillar: (typeof pillars)[number];
  hue: "aurora" | "teal";
  cardsRef: React.MutableRefObject<(HTMLLIElement | null)[]>;
  className?: string;
  onFocusCapture?: () => void;
  footer?: React.ReactNode;
};

const PillarColumn = forwardRef<HTMLDivElement, PillarColumnProps>(function PillarColumn(
  { pillar, hue, cardsRef, className, onFocusCapture, footer },
  ref,
) {
  const isAurora = hue === "aurora";
  return (
    <div ref={ref} onFocusCapture={onFocusCapture} className={className}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className={cn("h-px w-8", isAurora ? "bg-aurora" : "bg-teal")} />
        <h3 className={cn("t-label", isAurora ? "text-aurora" : "text-teal")}>{pillar.title}</h3>
      </div>
      <ul className="mt-4 space-y-3">
        {pillar.areas.map((area, idx) => (
          <li
            key={area.name}
            ref={(node) => {
              cardsRef.current[idx] = node;
            }}
            className={cn(
              "group flex items-center gap-4 rounded-2xl border border-line bg-ink/85 p-3.5 backdrop-blur-md transition-[border-color,background-color] duration-300 sm:p-4",
              isAurora
                ? "hover:border-aurora/45 hover:bg-night-2/90"
                : "hover:border-teal/45 hover:bg-night-2/90",
            )}
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-ink sm:size-20">
              <Image
                src={area.image}
                alt=""
                width={80}
                height={80}
                sizes="(min-width: 640px) 80px, 64px"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="t-h3 transition-transform duration-300 group-hover:translate-x-1">
                {area.name}
              </p>
              <p className="mt-1 text-mist">{area.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {footer}
    </div>
  );
});

/**
 * Scroll-driven capabilities showcase ("Where we put our engineering"):
 * - Stage 0: Intro on left, CrystalizedBall on right.
 * - Stage 1: Scroll glides the orb right -> left; Content 1 (AI and intelligent systems) rises in on right.
 * - Stage 2: Scroll further glides the orb left -> right; Content 2 (Software engineering) rises in on left.
 */
export function CapabilitiesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbWrapRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const content1Ref = useRef<HTMLDivElement>(null);
  const content2Ref = useRef<HTMLDivElement>(null);
  const c1CardsRef = useRef<(HTMLLIElement | null)[]>([]);
  const c2CardsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetP = 0;
    let smoothP = 0;
    let raf = 0;
    let mounted = true;

    const readProgress = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    const apply = (p: number) => {
      const isDesktop = window.innerWidth >= 1024;
      const staticMode = !isDesktop || mq.matches;

      const orbEl = orbWrapRef.current;
      if (orbEl) {
        orbEl.style.transform = staticMode
          ? ""
          : `translate3d(${orbPositionAt(p) * 100}%, 0, 0)`;
      }

      if (staticMode) {
        applyPanelMotion(introRef.current, null);
        applyPanelMotion(content1Ref.current, null, c1CardsRef.current);
        applyPanelMotion(content2Ref.current, null, c2CardsRef.current);
        return;
      }

      applyPanelMotion(introRef.current, stageMotion(p, 0, 0, 0.22, 0.36));
      applyPanelMotion(
        content1Ref.current,
        stageMotion(p, 0.28, 0.42, 0.58, 0.72),
        c1CardsRef.current,
      );
      applyPanelMotion(
        content2Ref.current,
        stageMotion(p, 0.64, 0.78, 1, 1),
        c2CardsRef.current,
      );
    };

    const tick = () => {
      raf = 0;
      if (!mounted) return;
      targetP = readProgress();

      if (mq.matches || window.innerWidth < 1024) {
        smoothP = targetP;
        apply(smoothP);
        return;
      }

      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0006) {
        smoothP = targetP;
        apply(smoothP);
        return;
      }

      // Smooth damped interpolation so mouse-wheel notches glide seamlessly.
      smoothP += diff * 0.12;
      apply(smoothP);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Snap immediately on initial mount so there is no flash before first scroll.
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

  const revealStageTwoOnFocus = () => {
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetTop = el.getBoundingClientRect().top + window.scrollY + scrollable * 0.85;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const pillarOne = pillars[0];
  const pillarTwo = pillars[1];

  return (
    <section
      ref={sectionRef}
      aria-label="Capabilities"
      className="relative border-t border-line bg-night/60 py-16 sm:py-20 lg:h-[320svh] lg:py-0"
    >
      <div className="wrap lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center lg:overflow-x-clip lg:pt-[4.5rem]">
        <div className="relative grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Intro (Left side in Stage 0) */}
          <div
            ref={introRef}
            className="order-1 relative z-10 will-change-[transform,opacity] lg:col-start-1 lg:row-start-1"
          >
            <h2 className="t-h2 max-w-[14ch]">Where we put our engineering</h2>
            <p className="t-lead mt-6 max-w-[36ch] text-mist">
              The areas we focus on. What we take on is agreed project by project.
            </p>
          </div>

          {/* Preserved Content 1: AI and intelligent systems (Right side in Stage 1) */}
          <PillarColumn
            ref={content1Ref}
            pillar={pillarOne}
            hue="aurora"
            cardsRef={c1CardsRef}
            className="order-3 relative z-10 will-change-[transform,opacity] lg:col-start-2 lg:row-start-1"
          />

          {/* Preserved Content 2: Software engineering + See our solutions (Left side in Stage 2) */}
          <PillarColumn
            ref={content2Ref}
            pillar={pillarTwo}
            hue="teal"
            cardsRef={c2CardsRef}
            onFocusCapture={revealStageTwoOnFocus}
            className="order-4 relative z-10 will-change-[transform,opacity] lg:col-start-1 lg:row-start-1"
            footer={
              <TextLink href="/solutions" className="mt-6">
                See our solutions
              </TextLink>
            }
          />

          {/* CrystalizedBall orb: glides right -> left -> right across the pinned window on desktop */}
          <div
            aria-hidden="true"
            className="order-2 lg:pointer-events-none lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:flex lg:items-center"
          >
            <div
              ref={orbWrapRef}
              className="relative h-[22rem] w-full will-change-transform sm:h-[28rem] lg:pointer-events-auto lg:h-[min(36rem,calc(100svh-6rem))] lg:w-1/2 lg:px-4"
            >
              <CrystalizedBall
                preset="nebula"
                color="#9478ff"
                size={0.7}
                crackle={1}
                fill={0.45}
                interactive
                hoverStrength={0.7}
                flares={0.5}
                particleCount={18000}
                depth={0.5}
                sway={0.4}
                twinkle={0.6}
                haze={0.8}
                dustSpeed={1.2}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
