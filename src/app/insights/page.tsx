import type { Metadata } from "next";
import Link from "next/link";
import { insightTopics } from "@/content/site";
import { featuredInsight, formatDate, sortedInsights, type Insight } from "@/content/insights";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Insights",
  description: "Writing from Infinitica on artificial intelligence, software engineering and automation.",
};

function ArticleMeta({ insight }: { insight: Insight }) {
  return (
    <p className="t-label text-dim">
      <span className="text-aurora">{insight.topic}</span>
      <span className="mx-2">/</span>
      <time dateTime={insight.published}>{formatDate(insight.published)}</time>
    </p>
  );
}

export default function InsightsPage() {
  const featured = featuredInsight();
  const rest = sortedInsights().filter((i) => i !== featured);

  return (
    <>
      <PageHero
        kicker="Insights"
        title="Notes on intelligent systems"
        lede="Writing from Infinitica on artificial intelligence, software engineering, automation and the technology around them."
      />

      <section className="wrap py-24 sm:py-28">
        {featured ? (
          <>
            <h2 className="t-label text-mist">Featured</h2>
            <Link
              href={`/insights/${featured.slug}`}
              className="group mt-6 block rounded-3xl border border-line bg-night p-8 transition-colors hover:border-aurora/60 sm:p-12"
            >
              <ArticleMeta insight={featured} />
              <h3 className="t-h2 mt-5 max-w-[22ch]">{featured.title}</h3>
              <p className="t-lead mt-5 max-w-2xl text-mist">{featured.summary}</p>
            </Link>

            {rest.length > 0 && (
              <>
                <h2 className="t-label mt-20 text-mist">Latest</h2>
                <ul className="mt-6 border-t border-line">
                  {rest.map((insight) => (
                    <li key={insight.slug} className="border-b border-line">
                      <Link href={`/insights/${insight.slug}`} className="group grid gap-3 py-8 md:grid-cols-[16rem_1fr]">
                        <ArticleMeta insight={insight} />
                        <span>
                          <span className="t-h3 block group-hover:text-aurora">{insight.title}</span>
                          <span className="mt-2 block text-mist">{insight.summary}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-line bg-night px-8 py-16 sm:px-14 sm:py-20">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aurora to-transparent" />
            <h2 className="t-h2 max-w-[18ch]">Our first articles are being written.</h2>
            <p className="t-lead mt-5 max-w-xl text-mist">
              Nothing is published yet. When it is, featured and latest articles will appear here.
            </p>
            <ButtonLink href="/contact" variant="secondary" className="mt-10">
              Suggest a topic
            </ButtonLink>
          </div>
        )}
      </section>

      <section className="border-t border-line py-24 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
          <div>
            <h2 className="reveal t-h2">Topics</h2>
            <p className="mt-5 text-mist">What we plan to write about.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {insightTopics.map((topic) => (
              <li key={topic} className="t-h3 bg-ink px-7 py-8">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
