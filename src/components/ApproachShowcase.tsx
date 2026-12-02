"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Anton } from "next/font/google";
import { gsap } from "gsap";
import { approach } from "@/content/site";
import { cn } from "@/lib/cn";

// Heavy condensed display face for this headline only; the rest of the site stays Manrope.
const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });

// Photo per step, shown in full colour.
const images = ["/assets/cap-data.jpg", "/assets/cap-software.jpg", "/assets/cap-cloud.jpg", "/assets/cap-ai-ml.jpg"];
const ACTIVE = 1; // the "Design" card is the highlighted one
const headline = ["How we approach", "the work"];
const lede = ["A proposed way of working, shaped", "to each engagement rather than", "followed as a fixed process."];

const THUMB_H = 45; // px height of a collapsed card

/**
 * Home "How we approach the work": small cards rise in at the centre, expand into four columns,
 * fade out, then the headline, rules, labels and cards build in. Plays once, the first time it is on screen.
 * Desktop with motion allowed only; elsewhere it is a static layout.
 */
export function ApproachShowcase() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      let ctx: gsap.Context | undefined;
      let master: gsap.core.Timeline | undefined;
      let visible = false;
      let done = false;

      const build = () => {
        ctx?.revert();
        ctx = gsap.context(() => {
          const q = gsap.utils.selector(el);
          const cols = q("[data-col]");
          const cards = q("[data-card]");
          const lines = q("[data-line]");
          const paras = q("[data-para]");
          const labels = q("[data-label]");
          const rule = q("[data-rule]");
          const dividers = q("[data-divider]");

          // Card targets, measured once per build (rebuilt on resize).
          const box = el.getBoundingClientRect();
          const rects = cols.map((c) => c.getBoundingClientRect());
          const s = THUMB_H / rects[0].height;
          const thumbW = rects[0].width * s;
          const at = (i: number, gap: number) => ({
            x: box.left + box.width / 2 + (i - 1.5) * gap - (rects[i].left + rects[i].width / 2),
            y: box.top + box.height / 2 - (rects[i].top + rects[i].height / 2),
          });
          const tight = cards.map((_, i) => at(i, thumbW + 10));

          const structure = [...lines, ...paras, ...labels, ...rule, ...dividers];
          const shown = "inset(0% 0% 0% 0%)";
          const clipped = "inset(0% 0% 100% 0%)"; // bottom edge masked away
          const thumbs = {
            x: (i: number) => tight[i].x,
            y: (i: number) => tight[i].y + THUMB_H, // just below the mask line
            scale: s,
            yPercent: 0,
            autoAlpha: 1,
            clipPath: clipped,
          };

          // Start state: blank section, cards parked as hidden thumbnails at the centre.
          gsap.set(structure, { autoAlpha: 0 });
          gsap.set(cols, { overflow: "visible" });
          gsap.set(cards, thumbs);
          gsap.set(dividers, { transformOrigin: "50% 100%" });
          gsap.set(rule, { transformOrigin: "0% 50%" });
          gsap.set(lines, { transformOrigin: "0% 100%" });

          const ease = "expo.out";
          const noIR = { immediateRender: false };

          master = gsap
            .timeline({
              paused: !visible,
              // The end state is the normal layout, so drop the inline styles and stop for good.
              onComplete: () => {
                done = true;
                ctx?.revert();
              },
            })
            // 1. Small cards rise into view through a mask line, left to right.
            .to(cards, { y: (i) => tight[i].y, clipPath: shown, duration: 0.8, ease, stagger: 0.08 }, 0.1)
            // 2. They expand together from the centre into their four columns.
            .to(cards, { x: 0, y: 0, scale: 1, duration: 1.2, ease: "expo.inOut" }, 1.2)
            // 3. The cards fade out.
            .to(cards, { autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 3.0)
            .set(cards, { yPercent: 101, autoAlpha: 1, ...noIR }, 3.65)
            .set(cols, { overflow: "hidden", ...noIR }, 3.65)
            // 4. Everything reveals: headline line by line (squashed and skewed, then snaps
            //    into place), lede, rule, dividers, labels, then the cards rise.
            .fromTo(lines, { autoAlpha: 1, yPercent: 110, skewY: 7, scaleY: 1.35 },
              { autoAlpha: 1, yPercent: 0, skewY: 0, scaleY: 1, duration: 1, ease, stagger: 0.15, ...noIR }, 3.8)
            .fromTo(paras, { autoAlpha: 1, yPercent: 110 },
              { autoAlpha: 1, yPercent: 0, duration: 0.9, ease, stagger: 0.08, ...noIR }, 4.3)
            .fromTo(rule, { autoAlpha: 1, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.9, ease, ...noIR }, 4.9)
            .fromTo(dividers, { autoAlpha: 1, scaleY: 0 }, { autoAlpha: 1, scaleY: 1, duration: 0.8, ease, stagger: 0.06, ...noIR }, 5.0)
            .fromTo(labels, { autoAlpha: 1, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 0.8, ease, stagger: 0.08, ...noIR }, 5.15)
            .to(cards, { yPercent: 0, duration: 1, ease, stagger: 0.12 }, 5.7);
        }, el);
      };

      build();

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) master?.play();
        else master?.pause();
      }, { threshold: 0.3 });
      io.observe(el);

      let timer = 0;
      const onResize = () => {
        if (done) return; // already showing the final layout
        clearTimeout(timer);
        timer = window.setTimeout(build, 200);
      };
      window.addEventListener("resize", onResize);

      return () => {
        io.disconnect();
        clearTimeout(timer);
        window.removeEventListener("resize", onResize);
        ctx?.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="approach-title" className="relative flex flex-col overflow-hidden md:h-[100svh] md:min-h-[44rem]">
      <div className="wrap flex flex-col gap-6 pt-24 sm:pt-28 md:flex-row md:items-end md:justify-between">
        <h2
          id="approach-title"
          className={cn(anton.className, "text-[clamp(3rem,1.2rem+6vw,6.5rem)] uppercase leading-[0.9] tracking-[-0.01em]")}
        >
          {headline.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-line className="block">{line}</span>
            </span>
          ))}
        </h2>
        <p className="text-mist">
          {lede.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-para className="block">{line}</span>
            </span>
          ))}
        </p>
      </div>

      <div className="mt-14 md:mt-auto">
        <div className="hidden grid-cols-4 md:grid" aria-hidden="true">
          {approach.map((step, i) => (
            <span key={step.name} className="overflow-hidden px-5 pb-2">
              <span data-label className="t-label block text-dim">STEP [0{i + 1}]</span>
            </span>
          ))}
        </div>
        <div data-rule className="h-px bg-ice/40" />

        <ol className="relative grid grid-cols-2 gap-px bg-ice/20 md:h-[45svh] md:min-h-[19rem] md:grid-cols-4 md:gap-0 md:bg-transparent">
          {approach.map((step, i) => (
            <li key={step.name} data-col className="relative aspect-[3/4] overflow-hidden bg-ink md:aspect-auto md:bg-transparent">
              <div
                data-card
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center gap-5",
                  i === ACTIVE ? "bg-aurora text-ink" : "bg-aurora/[0.07] text-ice",
                )}
              >
                <Image
                  src={images[i]}
                  alt=""
                  width={240}
                  height={270}
                  className="h-[135px] w-[120px] object-cover"
                />
                <h3 className="t-h3">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.name}
                </h3>
              </div>
            </li>
          ))}
          {[25, 50, 75].map((left) => (
            <span
              key={left}
              data-divider
              aria-hidden="true"
              className="absolute inset-y-0 hidden w-px bg-ice/40 md:block"
              style={{ left: `${left}%` }}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
