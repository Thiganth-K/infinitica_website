import Link from "next/link";
import { nav, products, site, socials } from "@/content/site";
import { FooterWordmark } from "./FooterWordmark";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

const linkClass = "rounded-sm text-mist transition-colors hover:text-ice";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-8 lg:py-20">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-5 text-mist">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="t-label text-dim">Company</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="t-label text-dim">Products</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products#${p.slug}`} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="t-label text-dim">Get in touch</h2>
          <p className="mt-4 text-mist">
            Send us a message through the{" "}
            <Link href="/contact" className="rounded-sm text-ice underline decoration-line-strong underline-offset-4 hover:decoration-aurora">
              enquiry form
            </Link>
            .
          </p>
          {/* Awaiting content: email, phone, address and social profile URLs. Add them here once confirmed. */}
        </div>
      </div>

      <FooterWordmark text={site.name} />

      <div className="wrap flex flex-col items-center gap-4 border-t border-line py-6 text-sm text-dim sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Infinitica. All rights reserved.</p>

        <ul className="flex items-center gap-2.5" aria-label="Social links">
          {socials.map((s) => (
            <li key={s.platform}>
              <a
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-mist transition-[color,border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-aurora/65 hover:bg-aurora/10 hover:text-ice"
              >
                <SocialIcon platform={s.platform} />
              </a>
            </li>
          ))}
        </ul>

        <p>Infinitica AI v1.0</p>
      </div>
    </footer>
  );
}
