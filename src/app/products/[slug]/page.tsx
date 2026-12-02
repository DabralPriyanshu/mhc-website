import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Headset, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { DeviceArt } from "@/components/DeviceArt";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { getProduct, products } from "@/lib/products";
import { telLink, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: `${product.name} on Rent & Sale`, description: product.short };
}

const perks = [
  { icon: Truck, text: "Same-day home delivery" },
  { icon: Sparkles, text: "Sanitised & tested" },
  { icon: ShieldCheck, text: "Genuine with warranty" },
  { icon: Headset, text: "24×7 support" },
];

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const availability = [product.rent && "Rent", product.sale && "Sale"].filter(Boolean).join(" & ");

  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/products", label: "Products" }, { label: product.name }]}
        title={product.name}
        subtitle={`Available on ${availability}. ${product.short}`}
      />

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Left: visual + details */}
          <div className="space-y-8">
            <div className="bg-hero relative overflow-hidden rounded-3xl p-8 shadow-xl">
              <div className="bg-grid absolute inset-0" />
              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-brand-orange px-3 py-1 text-xs font-bold text-white">
                  {product.badge}
                </span>
              )}
              <DeviceArt kind={product.kind} className="relative mx-auto h-64 w-64 drop-shadow-2xl sm:h-80 sm:w-80" />
              <div className="relative mt-4 flex flex-wrap justify-center gap-2">
                {product.variants.map((v) => (
                  <span key={v} className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                    {v}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/70 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy-900">About this equipment</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{product.description}</p>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-blue">Key features</h3>
                  <ul className="mt-4 space-y-3">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-teal/15">
                          <Check className="size-3 text-teal-700" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-blue">Recommended for</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.uses.map((u) => (
                      <span key={u} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">
                        {u}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {perks.map((p) => (
                  <div key={p.text} className="rounded-2xl bg-slate-50 p-4 text-center">
                    <p.icon className="mx-auto size-6 text-brand-blue" />
                    <p className="mt-2 text-xs font-semibold text-slate-700">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: quote card */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-20px_rgb(10_26_58/0.3)] ring-1 ring-slate-200/70 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy-900">Get the best price</h2>
              <p className="mt-1 text-sm text-slate-500">Call, WhatsApp or send a quick enquiry.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={telLink} className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 text-sm font-bold text-white">
                  <Phone className="size-4" /> Call now
                </a>
                <a
                  href={whatsappLink(`Hi MHC, I want details and price for ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </div>
              <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                <span className="h-px flex-1 bg-slate-200" /> or <span className="h-px flex-1 bg-slate-200" />
              </div>
              <QuoteForm defaultProduct={product.name} />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-navy-900">You may also need</h2>
            <Link href="/products" className="text-sm font-bold text-brand-blue hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
