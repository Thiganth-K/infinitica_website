"use client";

import { usePathname } from "next/navigation";
import { nav, socials } from "@/content/site";
import { Logo } from "./Logo";
import { ButtonLink } from "./ButtonLink";
import { SocialIcon } from "./SocialIcon";
import StaggeredMenu from "./StaggeredMenu";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// The three solid colours that sweep in when the menu opens: Ice White, then Aurora Purple,
// then the Obsidian Black panel itself.
const layers = ["#F4F4F4", "#B263FD"];

export function SiteHeader() {
  const pathname = usePathname();
  const items = [...nav, { href: "/contact", label: "Let's talk" }].map(({ href, label }) => ({
    label,
    link: href,
    ariaLabel: label,
    current: isActive(pathname, href),
  }));
  const socialItems = socials.map(({ platform, label, link }) => ({
    label,
    link,
    icon: <SocialIcon platform={platform} />,
  }));

  return (
    // key: remounting on navigation closes the menu, including after the browser Back button.
    <StaggeredMenu
      key={pathname}
      isFixed
      position="right"
      items={items}
      socialItems={socialItems}
      displaySocials={false}
      displayHeaderSocials
      displayItemNumbering
      colors={layers}
      accentColor="#B263FD" // Aurora Purple: active and hover links on the #120B20 panel
      menuButtonColor="#F4F4F4"
      openMenuButtonColor="#F4F4F4"
      changeMenuColorOnOpen={false}
      logo={<Logo />}
      cta={
        // max-sm:hidden sits in a media query, so it reliably beats ButtonLink's own inline-flex.
        <ButtonLink href="/contact" className="sm-cta min-h-10 px-5 max-sm:hidden">
          Let&apos;s talk
        </ButtonLink>
      }
    />
  );
}
