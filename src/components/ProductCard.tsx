import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { DeviceArt } from "./DeviceArt";
import { WhatsAppIcon } from "./BrandIcons";
import type { Product } from "@/lib/products";
import { telLink, whatsappLink } from "@/lib/site";

function Availability({ product }: { product: Product }) {
  return (
    <div className="flex gap-1.5">
      {product.rent && (
        <span className="rounded-full bg-brand-teal/15 px-2.5 py-0.5 text-[11px] font-bold text-teal-700">Rent</span>
      )}
      {product.sale && (
        <span className="rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-[11px] font-bold text-brand-blue">Buy</span>
      )}
    </div>
  );
}

/** Large card for the three hero products */
export function FeaturedProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_-15px_rgb(10_26_58/0.25)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-20px_rgb(10_26_58/0.4)]">
      <Link href={`/products/${product.slug}`} className="relative block overflow-hidden bg-hero p-6">
        <div className="bg-grid absolute inset-0" />
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-bold text-white shadow-lg">
            {product.badge}
          </span>
        )}
        <DeviceArt
          kind={product.kind}
          className="relative mx-auto h-48 w-48 drop-shadow-2xl transition duration-500 group-hover:scale-105 sm:h-52 sm:w-52"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-extrabold text-navy-900">{product.name}</h3>
          <Availability product={product} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.short}</p>
        <ul className="mt-4 space-y-2">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 size-4 shrink-0 text-brand-teal" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 py-3 text-sm font-bold text-white transition hover:bg-navy-700"
          >
            View details <ArrowRight className="size-4" />
          </Link>
          <a
            href={whatsappLink(`Hi MHC, I want to know the price of ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/10 py-3 text-sm font-bold text-[#128C7E] transition hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="size-4" /> Get price
          </a>
        </div>
      </div>
    </div>
  );
}

/** Wide card that closes the "other equipment" grid */
export function MoreEquipmentCard() {
  return (
    <div className="bg-hero relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 text-white sm:flex-row sm:items-center lg:col-span-2">
      <div className="bg-grid absolute inset-0" />
      <div className="relative">
        <h3 className="font-extrabold">Looking for something else?</h3>
        <p className="mt-1 text-sm text-white/70">
          Commodes, walkers, air mattresses, BP monitors and more. Just ask us.
        </p>
      </div>
      <div className="relative flex shrink-0 gap-2">
        <a
          href={whatsappLink("Hi MHC, I am looking for some medical equipment. Is it available?")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="size-4" /> Ask on WhatsApp
        </a>
        <a
          href={telLink}
          aria-label="Call us"
          className="grid size-10 place-items-center rounded-xl bg-white/10 transition hover:bg-white/20"
        >
          <Phone className="size-4" />
        </a>
      </div>
    </div>
  );
}

/** Compact card for other categories */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10 hover:ring-brand-blue/30"
    >
      <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-800 to-navy-600">
        <DeviceArt kind={product.kind} className="size-16 transition duration-300 group-hover:scale-110" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-navy-900">{product.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-500">{product.short}</p>
        <div className="mt-2">
          <Availability product={product} />
        </div>
      </div>
      <ArrowRight className="size-5 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-blue" />
    </Link>
  );
}
