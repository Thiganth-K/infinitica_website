# Graph Report - infinitica_website  (2026-12-02)

## Corpus Check
- 50 files · ~108,491 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .example 1, (none) 1, .css 1)

## Summary
- 182 nodes · 386 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.84)
- Token cost: 54,407 input · 0 output

## Community Hubs (Navigation)
- Page Routes
- Package Manifest
- Insights and Content Gaps
- TypeScript Config
- Contact Enquiry Flow
- Root Layout and Chrome
- Architecture Docs
- About and Contact Pages
- Dev Dependencies
- Enquiry Delivery Concepts
- PostCSS Config

## God Nodes (most connected - your core abstractions)
1. `cn()` - 22 edges
2. `compilerOptions` - 17 edges
3. `ButtonLink()` - 16 edges
4. `next` - 15 edges
5. `PageHero()` - 13 edges
6. `Aurora()` - 12 edges
7. `ClosingCta()` - 11 edges
8. `HomePage()` - 10 edges
9. `ContactForm()` - 8 edges
10. `Placeholder()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Next.js Breaking Changes Warning` --conceptually_related_to--> `Next.js 16 App Router`  [INFERRED]
  AGENTS.md → README.md
- `AboutPage()` --calls--> `ClosingCta()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/ClosingCta.tsx
- `ContactForm()` --indirect_call--> `sendEnquiry()`  [INFERRED]
  src/app/contact/ContactForm.tsx → src/app/contact/actions.ts
- `ContactForm()` --calls--> `cn()`  [EXTRACTED]
  src/app/contact/ContactForm.tsx → src/lib/cn.ts
- `ContactPage()` --calls--> `ContactForm()`  [EXTRACTED]
  src/app/contact/page.tsx → src/app/contact/ContactForm.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Contact Enquiry Delivery Flow** — readme_contact_form, readme_honeypot_bot_filter, readme_enquiry_payload, readme_contact_webhook_url [EXTRACTED 1.00]
- **Content Gap Tracking** — readme_content_still_needed, readme_placeholder_component, src_content_insights, readme_products_sentra_zippy_mind [INFERRED 0.85]

## Communities (11 total, 1 thin omitted)

### Community 0 - "Page Routes"
Cohesion: 0.15
Nodes (28): metadata, NotFound(), HomePage(), reasons, stagger(), metadata, ProductsPage(), examples (+20 more)

### Community 1 - "Package Manifest"
Cohesion: 0.08
Nodes (24): dependencies, next, react, react-dom, name, private, scripts, build (+16 more)

### Community 2 - "Insights and Content Gaps"
Cohesion: 0.17
Nodes (16): Content Still Needed, Placeholder Component, Products (Sentra, Zippy Mind), ArticleMeta(), InsightsPage(), metadata, dynamicParams, find() (+8 more)

### Community 3 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 4 - "Contact Enquiry Flow"
Cohesion: 0.23
Nodes (14): ref_node_assert, ref_node_test, sendEnquiry(), ContactForm(), Field(), Enquiry, EnquiryState, enquiryTypes (+6 more)

### Community 5 - "Root Layout and Chrome"
Cohesion: 0.21
Nodes (13): nextConfig, next, src_app_globals, manrope, metadata, RootLayout(), viewport, Logo() (+5 more)

### Community 6 - "Architecture Docs"
Cohesion: 0.18
Nodes (13): generate-agent-files.js, node_modules/next/dist/docs, Next.js Agent Rules, Next.js Breaking Changes Warning, CSS-only Motion (no animation/UI libraries), Dark Aurora Design System, globals.css, Infinitica AI v1.0 Website (+5 more)

### Community 7 - "About and Contact Pages"
Cohesion: 0.36
Nodes (7): AboutPage(), metadata, principles, ContactPage(), metadata, PageHero(), Placeholder()

### Community 8 - "Dev Dependencies"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+1 more)

### Community 9 - "Enquiry Delivery Concepts"
Cohesion: 0.67
Nodes (4): Contact Form (client form, server action, shared validation), CONTACT_WEBHOOK_URL, Enquiry Payload {name,email,company,type,message,receivedAt}, Honeypot Bot Filter

## Knowledge Gaps
- **72 isolated node(s):** `nextConfig`, `name`, `version`, `private`, `dev` (+67 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 79 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Root Layout and Chrome` to `Page Routes`, `Package Manifest`, `Insights and Content Gaps`, `About and Contact Pages`?**
  _High betweenness centrality (0.255) - this node is a cross-community bridge._
- **Why does `Site Components (Aurora, Horizon, SiteHeader, SiteFooter, PageHero, ClosingCta, Approach, ButtonLink/TextLink, Logo)` connect `Architecture Docs` to `Page Routes`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `nextConfig`, `name`, `version` to the rest of the system?**
  _72 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.1475609756097561 - nodes in this community are weakly interconnected._
- **Should `Package Manifest` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._