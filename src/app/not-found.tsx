import type { Metadata } from "next";
import { Aurora } from "@/components/Aurora";

export const metadata: Metadata = { title: "Page not found" };
import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24">
      <Aurora intensity="soft" />
      <div className="wrap relative">
        <h1 className="t-title max-w-[14ch]">This page does not exist</h1>
        <p className="t-lead mt-6 max-w-lg text-mist">The link may be out of date, or the address mistyped.</p>
        <ButtonLink href="/" className="mt-10">Go to the home page</ButtonLink>
      </div>
    </section>
  );
}
