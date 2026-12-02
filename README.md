# Infinitica AI v1.0

Corporate website for Infinitica. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
Dark Aurora design system, Manrope typeface. Page motion is CSS only; GSAP is used by the
site menu alone (`src/components/StaggeredMenu.jsx`, adapted from React Bits).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint && npm test
```

## Configuration

Copy `.env.example` to `.env.local`.

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute links in share previews. Set it in production. |
| `CONTACT_WEBHOOK_URL` | Delivering contact-form enquiries. Any endpoint that accepts a JSON POST (CRM, Slack/Teams workflow, Zapier/Make, your own API). Without it the form validates but tells the visitor enquiries are not connected yet. |

Enquiry payload: `{ name, email, company, type, message, receivedAt }`.
Bots are filtered with a hidden honeypot field. For heavy spam, add rate limiting at the host (e.g. Vercel Firewall).

## Where things live

```
src/
  app/                 routes: / about solutions products insights insights/[slug] contact
    contact/           form (client), server action, shared validation
    globals.css        design tokens, type scale, aurora, motion
  components/          Aurora, Horizon, SiteHeader, SiteFooter, PageHero, ClosingCta,
                       Approach, ButtonLink/TextLink, Placeholder, Logo,
                       StaggeredMenu (React Bits menu; changes marked "Infinitica:"),
                       LineSpiral (React Bits WebGL background for the home hero)
  content/
    site.ts            nav, products, solution pillars, approach steps
    insights.ts        articles: add an entry to publish it
tests/                 node:test unit tests (no test framework dependency)
public/assets/         infinitica-logo.png (original), infinitica-mark.png (tight crop)
```

## Content still needed

Every gap is rendered with the `<Placeholder>` component ("Awaiting content: ...").
Search the code for `<Placeholder` to find them all:

- About: company story, mission statement
- Products: Sentra and Zippy Mind descriptions; features and product links for all three
- Contact: email, phone, address
- Footer: social profile URLs
- Insights: articles (`src/content/insights.ts`)

Positioning copy written for this build (approach, principles, "Why Infinitica", solution
descriptions) is draft and should be approved by Infinitica.
