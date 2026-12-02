import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "About",
  description: "Who Infinitica is, what we believe about engineering intelligent systems, and the principles we work by.",
};

const principles = [
  { name: "Clarity over cleverness", text: "A system people can understand is a system people can trust, fix and extend." },
  { name: "Evidence before claims", text: "We measure what a system does in real use and report it as it is." },
  { name: "People stay in charge", text: "Automation takes on the work; people keep the decisions that carry real consequences." },
  { name: "Built to last", text: "We design for the second year of a system, not just the launch." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Infinitica"
        title="Engineering intelligence people can rely on"
        lede="Infinitica is a technology company focused on intelligent systems and software engineering, and the company behind Hiresapien, Sentra and Zippy Mind."
      />

      {/* Introduction + story */}
      <section className="wrap grid gap-12 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="reveal t-h2">Who we are</h2>
          <p className="t-lead mt-6 max-w-[38rem] text-mist">
            We design and build intelligent systems and the software around them. Some of that work
            becomes our own products. The rest is done with organisations that want intelligence
            built into the way they already operate.
          </p>
        </div>
        <div>
          <h2 className="reveal t-h2">Our story</h2>
          <Placeholder label="company story" className="mt-6">
            When and where Infinitica was founded, by whom, and the problem that started it. Add
            milestones only once they are confirmed.
          </Placeholder>
        </div>
      </section>

      {/* Vision & mission: one wide editorial band */}
      <section className="border-y border-line bg-night/60">
        <div className="wrap grid lg:grid-cols-2">
          <div className="border-b border-line py-20 lg:border-b-0 lg:border-r lg:py-28 lg:pr-16">
            <h2 className="t-label text-aurora">Vision</h2>
            <p className="reveal t-statement mt-6 max-w-[22ch]">{site.tagline}</p>
          </div>
          <div className="py-20 lg:py-28 lg:pl-16">
            <h2 className="t-label text-teal">Mission</h2>
            <Placeholder label="mission statement" className="mt-6">
              The confirmed mission statement goes here, in Infinitica&apos;s own words.
            </Placeholder>
          </div>
        </div>
      </section>

      {/* Engineering philosophy */}
      <section className="wrap py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <h2 className="reveal t-h2">Engineering philosophy</h2>
          <div className="space-y-6 text-mist t-lead max-w-[40rem]">
            <p>
              An intelligent system is only as good as the engineering around it. A strong model inside
              fragile software fails in the same ways fragile software always has.
            </p>
            <p>
              So we treat data, models, interfaces and infrastructure as one system, designed together,
              tested together and owned together after launch.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <h2 className="reveal t-h2">Principles we work by</h2>
          <dl className="mt-14 grid border-t border-line sm:grid-cols-2">
            {principles.map((p, i) => (
              <div
                key={p.name}
                className={`border-b border-line py-10 sm:px-0 ${i % 2 === 0 ? "sm:border-r sm:pr-10" : "sm:pl-10"}`}
              >
                <dt className="t-h3">{p.name}</dt>
                <dd className="mt-3 max-w-[40ch] text-mist">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingCta title="Want to work with us?" text="Tell us about the system you have in mind." />
    </>
  );
}
