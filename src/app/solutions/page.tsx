import type { Metadata } from "next";
import { pillars } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { Approach } from "@/components/Approach";
import { ClosingCta } from "@/components/ClosingCta";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Solutions",
  description: "AI and intelligent systems, and the software engineering they depend on.",
};

const layers = [
  { name: "Data", text: "Collection, storage, quality and access." },
  { name: "Models", text: "Selection, training, evaluation and monitoring." },
  { name: "Applications", text: "Web and platform software people use every day." },
  { name: "Infrastructure", text: "Cloud deployment, scaling and observability." },
];

const examples = [
  "Routing and checking documents that currently move by email and spreadsheet.",
  "Making operational data searchable and usable for planning decisions.",
  "Adding prediction or classification to an existing product.",
  "Replacing a fragile internal tool with software built to be maintained.",
  "Connecting systems so the same data is not entered twice.",
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker="Solutions"
        title="Intelligence, and the engineering under it"
        lede="Two areas of work that belong together: AI and intelligent systems, and the software engineering that makes them dependable."
      >
        <ButtonLink href="#intelligent-systems" variant="secondary">AI and intelligent systems</ButtonLink>
        <ButtonLink href="#software-engineering" variant="secondary">Software engineering</ButtonLink>
      </PageHero>

      {pillars.map((pillar, p) => {
        const teal = p === 1;
        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={cn("scroll-mt-24 py-24 sm:py-32", teal && "border-t border-line bg-night/60")}
          >
            <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className={cn("lg:col-span-5", teal && "lg:order-2 lg:col-start-8")}>
                <p className={cn("t-label", teal ? "text-teal" : "text-aurora")}>Pillar {p + 1} of 2</p>
                <h2 className="reveal t-h2 mt-4">{pillar.title}</h2>
                <p className="t-lead mt-6 text-mist">{pillar.intro}</p>
              </div>
              <ul className={cn("space-y-4 lg:col-span-6", teal ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                {pillar.areas.map((area) => (
                  <li
                    key={area.name}
                    className={cn(
                      "rounded-2xl border border-line bg-ink/60 p-7 transition-colors sm:p-8",
                      teal ? "hover:border-teal/50" : "hover:border-aurora/50",
                    )}
                  >
                    <h3 className="t-h3">{area.name}</h3>
                    <p className="mt-3 text-mist">{area.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <h2 className="reveal t-h2 max-w-[18ch]">How a project moves</h2>
          <p className="mt-5 max-w-xl text-mist">
            A proposed way of working. Each engagement shapes how much time goes into each step.
          </p>
          <div className="mt-16">
            <Approach />
          </div>
        </div>
      </section>

      {/* Technology ecosystem as a layered stack */}
      <section className="border-t border-line bg-night/60 py-24 sm:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
          <div>
            <h2 className="reveal t-h2">The layers we work across</h2>
            <p className="mt-5 text-mist">
              Intelligent systems span the whole stack. Specific tools and platforms are chosen per
              project.
            </p>
          </div>
          <ol className="space-y-2">
            {layers.map((layer, i) => (
              <li
                key={layer.name}
                className={cn(
                  "grid items-baseline gap-1 rounded-xl border border-line bg-ink/70 px-6 py-5 sm:grid-cols-[12.5rem_1fr] sm:gap-4",
                  ["", "lg:ml-5", "lg:ml-10", "lg:ml-15"][i],
                )}
              >
                <span className="t-h3">{layer.name}</span>
                <span className="text-mist">{layer.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <h2 className="reveal t-h2 max-w-[20ch]">Where this kind of work fits</h2>
          <p className="mt-5 max-w-xl text-mist">
            Typical problems this work addresses. These are illustrations, not past client projects.
          </p>
          <ul className="mt-14 border-t border-line">
            {examples.map((ex) => (
              <li key={ex} className="t-statement border-b border-line py-7 text-ice/90">
                {ex}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta title="Bring us a problem" text="Describe what you are trying to solve. We will tell you honestly whether we are the right fit." />
    </>
  );
}
