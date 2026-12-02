"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type WhyReason = {
  title: string;
  text: string;
  image: string;
  titleClass: string;
};

/**
 * "Why Infinitica" 3-card showcase:
 * Cards 1 and 3 start tucked behind the center card (2), then fan out smoothly
 * to the left and right when the section scrolls into view.
 */
export function WhyInfinitica({ reasons }: { reasons: WhyReason[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      onFocusCapture={() => setRevealed(true)}
      className="wrap overflow-x-clip py-24 sm:py-32"
    >
      <div className="text-center">
        <h2 className="reveal t-h2">Why Infinitica</h2>
        <p className="mx-auto mt-4 max-w-md text-mist">
          What you can expect from working with us.
        </p>
      </div>

      <ol ref={listRef} className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
        {reasons.map((r, idx) => {
          const isLeft = idx === 0;
          const isCenter = idx === 1;
          const isRight = idx === 2;

          return (
            <li
              key={r.title}
              style={{ transitionDelay: revealed && !isCenter ? "140ms" : "0ms" }}
              className={cn(
                "group relative flex aspect-[3/4] min-h-[24rem] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-night p-6 transition-[transform,translate,scale,opacity,border-color] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] hover:border-aurora/45 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 sm:p-7",
                isCenter ? "z-20" : "z-10",
                revealed
                  ? "translate-y-0 opacity-100 md:translate-x-0 md:scale-100"
                  : cn(
                      "translate-y-6 opacity-0 md:translate-y-0",
                      isCenter && "md:scale-[1.02] md:opacity-100",
                      isLeft &&
                        "md:translate-x-[calc(100%+1.25rem)] md:scale-[0.92] md:opacity-100 lg:translate-x-[calc(100%+1.5rem)]",
                      isRight &&
                        "md:-translate-x-[calc(100%+1.25rem)] md:scale-[0.92] md:opacity-100 lg:-translate-x-[calc(100%+1.5rem)]",
                    ),
              )}
            >
              <Image
                src={r.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-[transform,scale] duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-ink/85"
              />
              <h3
                className={cn(
                  "t-h3 relative z-10 text-center uppercase tracking-[-0.02em]",
                  r.titleClass,
                )}
              >
                {r.title}
              </h3>
              <p className="relative z-10 text-center text-[0.9375rem] leading-relaxed text-mist">
                {r.text}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
