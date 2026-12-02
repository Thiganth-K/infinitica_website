import { approach } from "@/content/site";

/** Discover → Design → Engineer → Evolve, laid out along the horizon line. */
export function Approach() {
  return (
    <ol className="relative grid gap-10 border-l border-line-strong pl-8 md:grid-cols-4 md:gap-8 md:border-l-0 md:border-t md:pl-0 md:pt-10">
      {approach.map((step, i) => (
        <li key={step.name} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[2.3rem] top-1.5 size-2.5 rounded-full bg-aurora shadow-[0_0_0_6px_var(--color-ink),0_0_18px_var(--color-aurora)] md:-top-[2.95rem] md:left-0"
          />
          <p className="t-label text-dim">Step {i + 1}</p>
          <h3 className="t-h3 mt-2">{step.name}</h3>
          <p className="mt-3 text-mist">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
