import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Let's talk",
  description: "Send Infinitica an enquiry about our products, AI and intelligent systems, software engineering or partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Let's talk"
        title="Tell us what you are building"
        lede="Product questions, a system you want to build, or a partnership idea. Tell us what you need in a few sentences."
      />

      <section className="wrap grid gap-16 py-24 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
        <div>
          <h2 className="t-h2">Send an enquiry</h2>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-10 lg:pt-3">
          <div>
            <h2 className="t-h3">Contact details</h2>
            <Placeholder label="email, phone and address" className="mt-4">
              Infinitica&apos;s published contact details go here.
            </Placeholder>
          </div>
          <div>
            <h2 className="t-h3">Partnerships</h2>
            <p className="mt-3 text-mist">
              If you are interested in partnering with Infinitica, on technology, distribution or
              research, choose <span className="text-ice">Partnership</span> in the form and tell us
              what you have in mind.
            </p>
          </div>
        </aside>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <p className="reveal t-statement mx-auto max-w-[30ch] text-center">
            Every system starts as a conversation about a problem worth solving.
          </p>
        </div>
      </section>
    </>
  );
}
