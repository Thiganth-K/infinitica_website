import { Roboto_Flex } from "next/font/google";
import LineSpiral from "@/components/LineSpiral";
import TextPressure from "@/components/TextPressure";
import DitherVeil from "@/components/DitherVeil";
import { ButtonLink, TextLink } from "@/components/ButtonLink";
import { ApproachShowcase } from "@/components/ApproachShowcase";
import { CapabilitiesShowcase } from "@/components/CapabilitiesShowcase";
import { ClosingCta } from "@/components/ClosingCta";
import { ProductReveal } from "@/components/ProductReveal";
import { StackCard } from "@/components/StackCard";
import { WhyInfinitica } from "@/components/WhyInfinitica";
import { cn } from "@/lib/cn";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

// Variable font with weight + width axes for the TextPressure line. Self-hosted by next/font and
// loaded on the home page only; the rest of the site stays Manrope.
const robotoFlex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth"], variable: "--font-roboto-flex", display: "swap" });

const reasons = [
  {
    title: "We build products of our own.",
    text: "Hiresapien, Sentra and Zippy Mind are Infinitica products. Building and maintaining them keeps us honest about what it takes to run software after launch.",
    image: "/assets/why-products.jpg",
    titleClass: "text-aurora",
  },
  {
    title: "The model and the software are one system.",
    text: "Intelligence is only useful inside software people can rely on. We design both together instead of attaching AI to an application at the end.",
    image: "/assets/why-system.jpg",
    titleClass: "text-teal",
  },
  {
    title: "We start with the problem, not the technology.",
    text: "If a simpler, non-AI solution does the job better, we will say so.",
    image: "/assets/why-problem.jpg",
    titleClass: "text-ice",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Card stack: each section pins and the next slides up over it (StackCard). */}
      {/* Hero */}
      <StackCard first>
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
        {/* WebGL line spiral (React Bits). Pauses off-screen and holds still under reduced motion. */}
        <div className="absolute inset-0">
          <LineSpiral
            colors={["#f2f5ff", "#10b981", "#7c3aed"]}
            lines={5}
            layers={3}
            twist={1}
            speed={1}
            spin={0.2}
            streaks={0.6}
            glow={0.6}
            mouseInteraction
            clickBurst
          />
        </div>
        {/* Legibility: a soft dark oval behind the centred text; the spiral stays bright around it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_52%,rgb(7_7_7/0.82)_0%,rgb(7_7_7/0.55)_55%,transparent_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="wrap relative flex flex-1 flex-col items-center justify-center py-20 text-center sm:py-24">
          {/* Not animated: the headline is the LCP element and must paint immediately. */}
          {/* Desktop: exactly two lines, sized so "Architecting the future of" fits on one. Phones wrap naturally. */}
          {/* aria-label: screen readers get the sentence whole, not letter by letter from TextPressure's spans. */}
          <h1
            aria-label="Architecting the future of intelligent systems."
            className={cn("t-display mx-auto max-w-[13ch] lg:max-w-none lg:text-[clamp(3.5rem,5.4vw,5.75rem)]", robotoFlex.variable)}>
            <span className="block lg:whitespace-nowrap">Architecting the future of</span>{" "}
            {/* max-sm:text-[0.85em]: the line never wraps and widens with the wave, so give it room on small phones. */}
            <span className="block max-sm:text-[0.85em] lg:whitespace-nowrap">
              {/* React Bits TextPressure: holds a steady rest style; letters swell smoothly near the cursor, then ease back. */}
              <TextPressure
                as="span"
                autoSize={false}
                uppercase={false}
                text="intelligent systems."
                fontFamily="var(--font-roboto-flex)"
                fontUrl=""
                flex={false}
                alpha={false}
                stroke={false}
                width
                weight
                italic
                radius={0.5}
                smoothing={0.6}
                idle="rest"
                restWeight={600}
                restWidth={100}
                idleSpeed={1}
                clickRipple
                strokeColor="#ff0000"
                strokeWidth={3}
                minFontSize={36}
              />
            </span>
          </h1>
          <div className="enter mt-8 flex flex-col items-center gap-10" style={stagger(1)}>
            <p className="t-lead mx-auto max-w-[36rem] text-mist">
              Infinitica designs and engineers intelligent systems, and the software they run on,
              for our own products and for organisations ready to put them to work.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/products">Explore our products</ButtonLink>
              <ButtonLink href="/solutions" variant="secondary">What we work on</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      </StackCard>

      {/* Company introduction */}
      {/* Fits the window: fills 100svh (clearing the 4.5rem fixed header), and sizes the 5:7 portrait from available height. */}
      <StackCard>
      <section className="wrap grid min-h-[100svh] content-center items-center gap-6 pb-8 pt-20 sm:gap-8 sm:pb-10 sm:pt-24 lg:h-[100svh] lg:min-h-[36rem] lg:grid-cols-[auto_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-16 lg:pb-12 lg:pt-[5.5rem] xl:gap-20">
        {/* Decorative dithered portrait (React Bits DitherVeil): the cursor, or a slow wander, reveals the photo. */}
        <div
          aria-hidden="true"
          className="aspect-[5/7] h-[min(32svh,16rem)] w-auto justify-self-center sm:h-[min(36svh,20rem)] lg:h-full lg:max-h-[min(38rem,72svh)]"
        >
          <DitherVeil
            src="/assets/who-we-are.jpg"
            pattern="floyd"
            pixelSize={2}
            inkColor="#070707" // Obsidian, the page colour, so the canvas has no visible edge
            paperColor="#d7f5ec"
            revealRadius={200}
            softness={0.6}
            linger={1}
            wander
          />
        </div>
        <div>
          <h2 className="t-label text-aurora">Who we are</h2>
          <p className="reveal t-statement mt-4 max-w-[34ch] lg:mt-6">
            {/* TextPressure, word mode: words sit still at rest; the 3-4 words nearest the cursor
                thicken (text stroke, so no reflow) and ease back when it leaves. */}
            <TextPressure
              as="span"
              split="words"
              autoSize={false}
              uppercase={false}
              text="Infinitica is an intelligent-systems and software engineering company. We build our own products, and bring the same engineering to the organisations we work with."
              fontFamily="inherit"
              fontUrl=""
              flex={false}
              width={false}
              weight
              italic={false}
              alpha={false}
              stroke={false}
              radius={0.38}
              smoothing={0.6}
              idle="rest"
              restWeight={500}
              clickRipple={false}
            />
          </p>
          <TextLink href="/about" className="mt-6 lg:mt-10">More about Infinitica</TextLink>
        </div>
      </section>
      </StackCard>

      {/* Capabilities: centered concentric rings that reveal both engineering pillars on scroll */}
      <StackCard>
        <CapabilitiesShowcase />
      </StackCard>

      {/* Product ecosystem */}
      <StackCard>
        <section className="relative overflow-hidden">
          <ProductReveal />
        </section>
      </StackCard>

      {/* Approach */}
      <StackCard>
        <ApproachShowcase />
      </StackCard>

      {/* Why Infinitica */}
      <StackCard>
        <WhyInfinitica reasons={reasons} />
      </StackCard>

      <StackCard>
        <ClosingCta ticket />
      </StackCard>
    </>
  );
}
