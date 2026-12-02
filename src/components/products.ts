import { products, type ProductHue } from "@/content/site";

/** Text colour per product hue. Electric is lightened so it stays readable on ink. */
export const hueText: Record<ProductHue, string> = {
  aurora: "text-aurora",
  teal: "text-teal",
  electric: "text-[#9a86ff]",
};

/** Products as InfiniteMenu tiles; each tile links to its section on the products page. */
export const productMenuItems = products.map((p) => ({
  image: p.image,
  link: `/products#${p.slug}`,
  title: p.name,
  description: p.summary ?? "Product overview coming soon.",
}));
