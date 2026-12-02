// Single source for site copy that appears in more than one place.
// Anything marked `pending` is shown as a visible placeholder until Infinitica supplies it.

export const site = {
  name: "Infinitica",
  tagline: "Architecting the future of intelligent systems.",
  description:
    "Infinitica is a technology company building intelligent systems and software, and the maker of Hiresapien, Sentra and Zippy Mind.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "Products" },
  { href: "/insights", label: "Insights" },
] as const;

export type SocialPlatform = "linkedin" | "instagram" | "github";

export type SocialItem = {
  platform: SocialPlatform;
  label: string;
  link: string;
};

// Placeholder URLs until Infinitica supplies confirmed social profile handles.
export const socials: SocialItem[] = [
  { platform: "linkedin", label: "LinkedIn", link: "https://www.linkedin.com" },
  { platform: "instagram", label: "Instagram", link: "https://www.instagram.com" },
  { platform: "github", label: "GitHub", link: "https://github.com" },
];

export type ProductHue = "aurora" | "teal" | "electric";

export type Product = {
  slug: string;
  name: string;
  hue: ProductHue;
  image: string;
  /** Verified one-line positioning. `null` means Infinitica has not supplied it yet. */
  summary: string | null;
  /** Verified focus areas. Empty means not supplied yet. */
  focus: string[];
};

export const products: Product[] = [
  {
    slug: "hiresapien",
    name: "Hiresapien",
    hue: "aurora",
    image: "/assets/product-hiresapien.png",
    summary: "Employability intelligence and skill development.",
    focus: ["Employability intelligence", "Skill development"],
  },
  {
    slug: "sentra",
    name: "Sentra",
    hue: "teal",
    image: "/assets/product-sentra.png",
    summary: null,
    focus: [],
  },
  {
    slug: "zippy-mind",
    name: "Zippy Mind",
    hue: "electric",
    image: "/assets/product-zippy-mind.png",
    summary: null,
    focus: [],
  },
];

// Proposed capability areas. Not presented as confirmed commercial offerings.
export const pillars = [
  {
    id: "intelligent-systems",
    title: "AI and intelligent systems",
    intro:
      "Systems that learn from data, make sense of it, and take on work that used to need a person in the loop.",
    areas: [
      {
        name: "AI and machine learning",
        text: "Models chosen, trained and evaluated against the problem in front of us, then put into production where they can be monitored.",
        image: "/assets/cap-ai-ml.jpg",
      },
      {
        name: "Intelligent automation",
        text: "Workflows that route, check and complete repetitive tasks, with people kept in charge of the decisions that matter.",
        image: "/assets/cap-automation.jpg",
      },
      {
        name: "Data intelligence",
        text: "Turning scattered operational data into something structured, queryable and useful for decisions.",
        image: "/assets/cap-data.jpg",
      },
    ],
  },
  {
    id: "software-engineering",
    title: "Software engineering",
    intro:
      "The engineering that intelligence depends on: applications, platforms and the connections between them.",
    areas: [
      {
        name: "Custom software development",
        text: "Web and platform software designed around how a team actually works, built to be maintained after launch.",
        image: "/assets/cap-software.jpg",
      },
      {
        name: "Cloud and platform engineering",
        text: "Infrastructure that deploys reliably, scales with use and stays observable when something goes wrong.",
        image: "/assets/cap-cloud.jpg",
      },
      {
        name: "System integration",
        text: "Connecting new systems to the ones already in place so data moves without manual copying.",
        image: "/assets/cap-integration.jpg",
      },
    ],
  },
] as const;

// A sequence, so it is numbered. Presented as a proposed way of working.
export const approach = [
  {
    name: "Discover",
    text: "Understand the problem, the people affected and the data available before choosing any technology.",
  },
  {
    name: "Design",
    text: "Shape the system: what it does, what it must never do, and how people will work with it.",
  },
  {
    name: "Engineer",
    text: "Build in small, testable increments so progress is visible and risk is found early.",
  },
  {
    name: "Evolve",
    text: "Measure the system in real use and improve it as the data and the organisation change.",
  },
] as const;

export const insightTopics = [
  "Artificial intelligence",
  "Software engineering",
  "Automation",
  "Technology",
] as const;
