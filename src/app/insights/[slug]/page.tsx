import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, insights } from "@/content/insights";
import { TextLink } from "@/components/ButtonLink";

// Only articles listed in content/insights.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

function find(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const insight = find((await params).slug);
  return insight ? { title: insight.title, description: insight.summary } : {};
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const insight = find((await params).slug);
  if (!insight) notFound();

  return (
    <div className="wrap">
    <article className="mx-auto max-w-3xl pb-24 pt-36 sm:pt-44">
      <TextLink href="/insights">All insights</TextLink>
      <p className="t-label mt-10 text-aurora">{insight.topic}</p>
      <h1 className="t-h2 mt-4">{insight.title}</h1>
      <time dateTime={insight.published} className="mt-4 block text-dim">
        {formatDate(insight.published)}
      </time>
      <div className="mt-12 space-y-6 text-[1.125rem] leading-[1.75] text-ice/90">
        {insight.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
    </div>
  );
}
