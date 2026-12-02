"use client";

import { useEffect, useRef, useState } from "react";
import InfiniteMenu from "./InfiniteMenu";
import { TextLink } from "./ButtonLink";
import { productMenuItems } from "./products";

const WORDS = ["An", "expanding", "universe", "of", "products,"];
const HOLD_MS = 3400; // headline on screen before it fades out
const SWAP_MS = 900; // headline fade-out before the sphere fades in

/**
 * Home product section. Plays once when it scrolls into view: the headline rises in at the
 * centre, holds, fades out, then the InfiniteMenu mounts (so its intro spin plays) and fades in.
 */
export function ProductReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"idle" | "in" | "out" | "menu">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setStage("in");
        timers.push(window.setTimeout(() => setStage("out"), HOLD_MS));
        timers.push(window.setTimeout(() => setStage("menu"), HOLD_MS + SWAP_MS));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const textHidden = stage === "out" || stage === "menu";

  return (
    <div ref={ref} className="menu-blend relative h-[640px] sm:h-[720px]" data-stage={stage}>
      {stage === "menu" && (
        <div className="enter-fade absolute inset-0">
          {/* Same look as the products page: the component defaults match that configuration. */}
          <InfiniteMenu items={productMenuItems} />
        </div>
      )}

      {/* inert once faded, so the hidden link can't take focus; the h2 stays for screen readers. */}
      <div
        inert={textHidden}
        className="product-intro wrap absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <p className="intro-item t-label text-aurora">Product ecosystem</p>
        <h2
          className="t-h2 mt-4 lg:whitespace-nowrap lg:text-[clamp(2rem,3.9vw,3.5rem)]"
          aria-label="An expanding universe of products, built in-house."
        >
          {WORDS.map((word, i) => (
            <span key={word} aria-hidden="true" className="word-reveal" style={{ "--i": i + 1 } as React.CSSProperties}>
              {word}{" "}
            </span>
          ))}
          <span aria-hidden="true" className="word-reveal" style={{ "--i": WORDS.length + 1 } as React.CSSProperties}>
            <span className="text-shimmer">built in-house.</span>
          </span>
        </h2>
        <p className="intro-item mt-6 text-mist" style={{ "--i": WORDS.length + 3 } as React.CSSProperties}>
          Spin the sphere to meet each one.{" "}
          <TextLink href="/products" className="ml-2">See every product</TextLink>
        </p>
      </div>
    </div>
  );
}
