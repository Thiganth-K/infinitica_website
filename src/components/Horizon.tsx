import { cn } from "@/lib/cn";

const TICKS = Array.from({ length: 49 }, (_, i) => i * 25);

/**
 * The engineered horizon the aurora sits above: a measured baseline with ruler ticks,
 * and optionally a signal line traced across it on load.
 */
export function Horizon({ signal = false, className }: { signal?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={cn("block h-20 w-full sm:h-28", className)}
    >
      {TICKS.map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={x % 100 === 0 ? 96 : 104}
          y2={112}
          stroke="rgb(244 244 244 / 0.22)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <line x1="0" x2="1200" y1="112" y2="112" stroke="rgb(244 244 244 / 0.28)" vectorEffect="non-scaling-stroke" />
      {signal && (
        // Only one signal horizon is used per page, so the gradient id stays unique.
        <>
        <defs>
          <linearGradient id="horizon-signal" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6545e8" stopOpacity="0" />
            <stop offset="0.35" stopColor="#b263fd" />
            <stop offset="0.75" stopColor="#43d9c5" />
            <stop offset="1" stopColor="#43d9c5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="draw"
          pathLength={1}
          d="M0 92 C 140 92 200 50 330 52 S 520 96 660 78 S 900 18 1040 34 S 1160 70 1200 66"
          fill="none"
          stroke="url(#horizon-signal)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        </>
      )}
    </svg>
  );
}
