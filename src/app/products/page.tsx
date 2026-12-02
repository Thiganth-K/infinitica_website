import type { Metadata } from "next";
import Image from "next/image";
import { products } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { Aurora } from "@/components/Aurora";
import { Placeholder } from "@/components/Placeholder";
import { ButtonLink } from "@/components/ButtonLink";
import { ClosingCta } from "@/components/ClosingCta";
import InfiniteMenu from "@/components/InfiniteMenu";
import { hueText, productMenuItems } from "@/components/products";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description: "Hiresapien, Sentra and Zippy Mind: the products built by Infinitica.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Hiresapien, Sentra and Zippy Mind"
        lede="Three products built by Infinitica. Each has its own focus, and each is built on the same engineering standards."
      >
        {products.map((p) => (
          <ButtonLink key={p.slug} href={`#${p.slug}`} variant="secondary">
            {p.name}
          </ButtonLink>
        ))}
      </PageHero>

      <section className="wrap grid gap-10 py-24 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <h2 className="reveal t-h2 max-w-[16ch]">One company, three products</h2>
        <p className="t-lead text-mist">
          Infinitica builds its own products alongside its engineering work. The products below are
          shown with the information confirmed so far. More detail will be added as each one is
          published.
        </p>
      </section>

      <section aria-label="Browse products" className="relative h-[600px] border-t border-line">
        <InfiniteMenu
          items={productMenuItems}
          count={160}
          tileSize={0.63}
          roundness={0.2}
          zoom={1.65}
          pullBack={1}
          stretch={0.6}
          inertia={0.6}
          autoplay={3}
          grayscale={true}
          dim={0.5}
          intro={true}
          showInfo={true}
          theme="dark"
          accentColor="#ffffff"
        />
      </section>

      {products.map((product, i) => (
        <section
          key={product.slug}
          id={product.slug}
          aria-labelledby={`${product.slug}-title`}
          className="relative scroll-mt-20 overflow-hidden border-t border-line py-24 sm:py-32"
        >
          <Aurora hue={product.hue} intensity="soft" className={cn("h-[85%]", i % 2 === 1 && "-scale-x-100")} />
          <div className="wrap relative grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-2 lg:col-start-7")}>
              <p className="t-label text-dim">Product {i + 1} of {products.length}</p>
              <h2 id={`${product.slug}-title`} className={cn("t-title mt-4", hueText[product.hue])}>
                {product.name}
              </h2>
              {product.summary ? (
                <p className="t-statement mt-6 max-w-[22ch]">{product.summary}</p>
              ) : (
                <p className="t-lead mt-6 max-w-[30ch] text-mist">
                  Product overview coming soon.
                </p>
              )}
            </div>

            <div className={cn("space-y-4 lg:col-span-5", i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
              {product.focus.length > 0 ? (
                <div className="rounded-2xl border border-line bg-ink/70 p-7 sm:p-8">
                  <h3 className="t-label text-mist">Focus areas</h3>
                  <ul className="mt-4 space-y-3">
                    {product.focus.map((f) => (
                      <li key={f} className="t-h3 flex items-center gap-3">
                        <span aria-hidden="true" className={cn("size-2 rounded-full bg-current", hueText[product.hue])} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Placeholder label={`${product.name} description`} className="bg-ink/70">
                  What {product.name} does and who it is for.
                </Placeholder>
              )}
              <Placeholder label={`${product.name} features and product link`} className="bg-ink/70">
                Confirmed features, screenshots and a link to the product site once it is public.
              </Placeholder>
            </div>
          </div>
        </section>
      ))}

      {/* How the products differ */}
      <section className="border-t border-line bg-night/60 py-24 sm:py-32">
        <div className="wrap">
          <h2 className="reveal t-h2 max-w-[18ch]">How the products differ</h2>
          <div className="mt-12">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="t-label py-4 pr-6 text-dim">Product</th>
                  <th scope="col" className="t-label py-4 pr-6 text-dim">Focus</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.slug} className="border-b border-line">
                    <th scope="row" className="py-6 pr-6 align-top">
                      <span className="flex items-center gap-3">
                        <Image src={p.image} alt="" width={512} height={512} className="h-auto w-7" />
                        <span className={cn("t-h3", hueText[p.hue])}>{p.name}</span>
                      </span>
                    </th>
                    <td className="py-6 align-top text-mist">{p.summary ?? "To be announced"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClosingCta title="Interested in a product?" text="Ask about availability, early access or a demonstration." action="Ask about a product" />
    </>
  );
}
