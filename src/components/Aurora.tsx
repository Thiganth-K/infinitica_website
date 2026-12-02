import { cn } from "@/lib/cn";
import type { ProductHue } from "@/content/site";

type Props = {
  hue?: ProductHue;
  intensity?: "full" | "soft";
  /** Curtain hangs from the top by default; "up" rises from the bottom edge. */
  direction?: "down" | "up";
  className?: string;
};

/** Decorative aurora curtain. Pure CSS, see `.aurora` in globals.css. */
export function Aurora({ hue = "aurora", intensity = "full", direction = "down", className }: Props) {
  return (
    <div
      aria-hidden="true"
      className={cn("aurora", direction === "up" && "-scale-y-100", className)}
      data-hue={hue}
      data-intensity={intensity}
    >
      <div className="aurora__glow" />
      <div className="aurora__rays">
        <div className="aurora__field" />
        <div className="aurora__field" />
        <div className="aurora__field" />
      </div>
    </div>
  );
}
