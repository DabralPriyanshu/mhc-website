import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { SocialLinks } from "@/components/Footer";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { mapsEmbed, mapsLink, site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote",
  description: `Call, WhatsApp or visit ${site.fullName}. Request a free quote for medical equipment on rent or sale.`,
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call us", value: site.phoneDisplay, href: telLink, note: "Fastest response" },
    { icon: WhatsAppIcon, title: "WhatsApp", value: "Chat with us", href: whatsappLink(), note: "Share prescription", external: true },
    { icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}`, note: "For bulk / hospital orders" },
    { icon: Clock, title: "Store hours", value: site.hours, note: site.emergency },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        title={<>Let&apos;s get you the <span className="text-gradient">right care</span></>}
        subtitle="Call, WhatsApp or visit our store. Our team is ready to help, any time."
      />

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const inner = (
              <>
                <span className="grid size-12 place-items-center rounded-xl bg-hero text-white">
                  <c.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">{c.title}</h3>
                <p className={`mt-1 font-bold text-navy-900 [overflow-wrap:anywhere] ${c.title === "Email" ? "text-sm" : ""}`}>{c.value}</p>
                <p className="mt-1 text-xs text-slate-500">{c.note}</p>
              </>
            );
            const cls =
              "block rounded-2xl bg-white p-6 shadow-[0_10px_40px_-15px_rgb(10_26_58/0.25)] ring-1 ring-slate-200/70 transition hover:-translate-y-1";
            return c.href ? (
              <a key={c.title} href={c.href} className={cls} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {inner}
              </a>
            ) : (
              <div key={c.title} className={cls}>{inner}</div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div id="quote" className="scroll-mt-28 rounded-3xl bg-white p-6 ring-1 ring-slate-200/70 sm:p-8">
          <h2 className="text-2xl font-extrabold text-navy-900">Request a quote</h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Tell us what you need. We&apos;ll share the best rent or purchase price.
          </p>
          <QuoteForm />
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl bg-navy-900 text-white">
          <iframe
            title="MHC store location"
            src={mapsEmbed}
            className="h-72 w-full flex-1 border-0 lg:h-auto lg:min-h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-extrabold">
              <MapPin className="size-5 text-brand-teal" /> Visit our store
            </h2>
            <p className="mt-2 text-white/70">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy-900"
              >
                <Navigation className="size-4" /> Get directions
              </a>
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
