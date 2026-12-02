// Published articles. Add an entry here to publish it: the list, the featured slot
// and the /insights/[slug] page are all generated from this array.
// It is empty on purpose: no articles have been published yet.

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** ISO date, e.g. "2027-01-15" */
  published: string;
  /** Paragraphs of the article body. */
  body: string[];
  featured?: boolean;
};

export const insights: Insight[] = [];

export function sortedInsights() {
  return [...insights].sort((a, b) => b.published.localeCompare(a.published));
}

// Dates are calendar days, so format in UTC: the server's time zone must not shift them.
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });
export const formatDate = (isoDay: string) => dateFormat.format(new Date(isoDay));

export function featuredInsight() {
  return insights.find((i) => i.featured) ?? sortedInsights()[0];
}
