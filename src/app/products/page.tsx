import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FeaturedProductCard, MoreEquipmentCard, ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/ui";
import { featuredProducts, otherProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products – BiPAP, CPAP, Oxygen Concentrators & more",
  description:
    "Browse BiPAP machines, CPAP machines, oxygen concentrators, hospital beds, wheelchairs and more, available on rent and sale.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Products" }]}
        title={<>Medical equipment on <span className="text-gradient">rent & sale</span></>}
        subtitle="Respiratory care machines and complete home-ICU equipment, delivered and set up at your home."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading center={false} eyebrow="Respiratory care" title="Breathing support machines" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((p) => (
            <FeaturedProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading center={false} eyebrow="Home care" title="Other medical equipment" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            <MoreEquipmentCard />
          </div>
        </div>
      </section>
    </>
  );
}
