import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Headset,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  Wrench,
} from "lucide-react";
import { DeviceArt } from "@/components/DeviceArt";
import { FeaturedProductCard, MoreEquipmentCard, ProductCard } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";
import { TestimonialMarquee } from "@/components/Testimonials";
import { SectionHeading, Stars } from "@/components/ui";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { VideoPlayer } from "@/components/VideoPlayer";
import { featuredProducts, otherProducts } from "@/lib/products";
import { mapsLink, site, telLink, whatsappLink } from "@/lib/site";

const stats = [
  { value: "10+", label: "Equipment types" },
  { value: "2 hrs", label: "Express delivery" },
  { value: "24×7", label: "Oxygen support" },
  { value: "5.0★", label: "Google rating" },
];

const steps = [
  {
    icon: Phone,
    title: "Call or WhatsApp",
    text: "Tell us what you need, or share your doctor's prescription. We'll suggest the right equipment.",
  },
  {
    icon: Truck,
    title: "Same-day delivery",
    text: "Sanitised equipment is delivered to your doorstep, often within 2 hours.",
  },
  {
    icon: Wrench,
    title: "Free setup & demo",
    text: "Our trained technician installs it, explains how to use it, and stays just a call away.",
  },
];

const reasons = [
  { icon: ShieldCheck, title: "Genuine branded equipment", text: "Only trusted, certified brands, with warranty on every purchase." },
  { icon: Sparkles, title: "Sanitised & tested", text: "Every rental unit is deep-cleaned and quality-checked before delivery." },
  { icon: BadgeIndianRupee, title: "Affordable rent & EMI", text: "Flexible daily, weekly and monthly rental plans at transparent prices." },
  { icon: Headset, title: "24×7 support", text: "Emergency oxygen support and on-call technicians, day or night." },
  { icon: Stethoscope, title: "Expert guidance", text: "We help you pick the right machine and mask for your doctor's prescription." },
  { icon: PackageCheck, title: "Free pickup", text: "When your rental ends, we pick the equipment up from your home. No hassle." },
];

const faqs = [
  {
    q: "Should I rent or buy an oxygen concentrator / BiPAP?",
    a: "For short-term needs such as post-surgery or post-COVID recovery, renting is more economical. For long-term therapy (more than 6 months), buying usually works out cheaper. Our team will help you decide.",
  },
  {
    q: "How quickly can you deliver?",
    a: "Within the city, we usually deliver the same day, and often within 2 hours. In emergencies, call us for priority dispatch.",
  },
  {
    q: "Do I need a doctor's prescription?",
    a: "For BiPAP and CPAP machines, we recommend a prescription so that we can set the correct pressure. For other equipment, a prescription is not mandatory.",
  },
  {
    q: "Is a security deposit required for rental?",
    a: "Yes, we take a small refundable security deposit, which is returned in full when the equipment is picked up.",
  },
  {
    q: "What if the machine stops working?",
    a: "Call or WhatsApp us. We'll guide you over the phone or replace the unit at no extra cost.",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="bg-hero relative overflow-hidden text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-28 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-36 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-white/85 backdrop-blur">
              <span className="rounded-full bg-brand-teal px-2 py-0.5 text-[10px] font-extrabold uppercase text-navy-950">New</span>
              Same-day delivery across the city
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Breathe easy at home with <span className="text-gradient">trusted medical care</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              BiPAP, CPAP, oxygen concentrators and complete home-ICU equipment on{" "}
              <strong className="text-white">rent & sale</strong>. Sanitised, tested and set up by experts, at your
              doorstep.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={telLink}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-navy-900 shadow-xl transition hover:-translate-y-0.5"
              >
                <Phone className="size-5" /> Call {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-xl shadow-[#25D366]/25 transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </a>
            </div>
            <Link
              href="/contact#quote"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-amber hover:gap-2.5 hover:text-white"
            >
              Or request a free quote <ArrowRight className="size-4 transition-all" />
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
              {["Free installation", "Refundable deposit", "Doctor-approved brands"].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-brand-teal" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-md lg:max-w-none">
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-teal/40 via-brand-blue/30 to-brand-orange/30 blur-3xl" />
            <div className="relative aspect-square">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-[12%] rounded-full border border-dashed border-white/15" />
              <DeviceArt kind="concentrator" className="absolute inset-[14%] animate-float drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />

              <div className="absolute -left-3 top-[10%] flex items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-4 sm:gap-3 sm:p-3 sm:pr-5 text-navy-900 shadow-2xl sm:-left-4">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-teal/15">
                  <Truck className="size-5 text-teal-600" />
                </span>
                <span>
                  <span className="block text-sm font-extrabold">Delivery in 2 hrs</span>
                  <span className="block text-xs text-slate-500">Free setup included</span>
                </span>
              </div>

              <div className="absolute -right-3 bottom-[14%] rounded-2xl bg-white p-3 text-navy-900 shadow-2xl sm:-right-2 sm:p-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold">5.0</span>
                  <Stars rating={5} className="size-3.5" />
                </div>
                <span className="block text-xs text-slate-500">Rated on Google</span>
              </div>

              <div className="absolute bottom-[4%] left-[4%] hidden items-center gap-2 rounded-full bg-navy-950/80 px-4 py-2 text-xs sm:flex font-semibold backdrop-blur">
                <span className="size-2 animate-pulse rounded-full bg-brand-teal" /> SpO₂ 98% · Breathing easy
              </div>
            </div>
          </div>
        </div>

        <svg className="absolute -bottom-px left-0 w-full text-[#f6f8fc]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 40 720 0v50z" />
        </svg>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-20px_rgb(10_26_58/0.3)] ring-1 ring-slate-200/70 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 text-center sm:p-8 ${i % 2 === 0 ? "border-r border-slate-100" : ""} ${
                i < 2 ? "border-b border-slate-100 lg:border-b-0" : ""
              } lg:border-r lg:last:border-r-0`}
            >
              <div className="text-3xl font-extrabold text-navy-900 sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURED PRODUCTS ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Our specialities"
          title={<>Respiratory care, <span className="text-brand-blue">done right</span></>}
          subtitle="Our most trusted machines for breathing support at home. Available on rent and for purchase."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((p) => (
            <FeaturedProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ---------------- OTHER CATEGORIES ---------------- */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              center={false}
              eyebrow="Complete home care"
              title="Everything for a home ICU"
              subtitle="From hospital beds to patient monitors, set up your loved one's care at home with a single call."
            />
            <Link
              href="/products"
              className="flex shrink-0 items-center gap-2 rounded-full border border-navy-900/15 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              View all products <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            <MoreEquipmentCard />
          </div>
        </div>
      </section>

      {/* ---------------- VIDEO: HOME ICU SETUP ---------------- */}
      <section className="bg-hero relative overflow-hidden py-20 text-white lg:py-28">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="order-2 lg:order-1">
            <VideoPlayer
              src="/videos/mhc-video.mp4"
              poster="/videos/mhc-video-poster.png"
              label="Home ICU setup with hospital bed, patient monitor and oxygen support, done by MHC"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              light
              center={false}
              eyebrow="See it in action"
              title={<>A complete <span className="text-gradient">ICU setup</span>, right at home</>}
              subtitle="Here's a real home-ICU room set up by our team. We deliver, install and test everything in a single visit, so your loved one gets hospital-level care in the comfort of home."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { label: "Hospital bed with side rails", href: "/products/hospital-bed" },
                { label: "Multipara patient monitor", href: "/products/patient-monitor" },
                { label: "Oxygen concentrator & cylinder", href: "/products/oxygen-concentrator" },
                { label: "Suction machine & IV stand", href: "/products/suction-machine" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold transition hover:border-brand-teal/50 hover:bg-white/10"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-teal/20">
                      <Check className="size-3.5 text-brand-teal" />
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink("Hi MHC, I want to set up an ICU at home. Please share the details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-5" /> Plan a home ICU
              </a>
              <a
                href={telLink}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                <Phone className="size-5" /> Talk to our team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="How it works"
          title="Equipment at home in 3 easy steps"
          subtitle="No paperwork hassles, no waiting. We make it simple when it matters most."
        />
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-gradient-to-r from-brand-teal via-brand-blue to-brand-orange opacity-40 md:block" />
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl bg-white p-8 text-center ring-1 ring-slate-200/70">
              <div className="relative mx-auto grid size-20 place-items-center rounded-2xl bg-hero text-white shadow-xl shadow-navy-900/20">
                <s.icon className="size-8" />
                <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-brand-orange text-xs font-extrabold">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- WHY CHOOSE US ---------------- */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="absolute -right-40 -top-40 size-[28rem] rounded-full bg-brand-teal/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Why families choose MHC"
              title="Care you can count on, every single time"
              subtitle="We're not just a shop. We're your local healthcare partner, here whenever your family needs us."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-navy-900/20 transition hover:-translate-y-0.5"
              >
                <Phone className="size-4" /> Talk to an expert
              </a>
              <Link
                href="/contact#quote"
                className="flex items-center gap-2 rounded-xl border border-navy-900/15 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
              >
                <CalendarCheck className="size-4" /> Book equipment
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="rounded-2xl bg-[#f6f8fc] p-6 ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-navy-900/10 hover:ring-brand-blue/30"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-teal to-brand-blue text-white shadow-lg shadow-brand-blue/20">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-bold text-navy-900">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section id="reviews" className="scroll-mt-24 bg-navy-950 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              light
              center={false}
              eyebrow="Customer reviews"
              title="Trusted by families across Dehradun"
              subtitle="Here's what our customers say about our service and support."
            />
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-4">
              <span className="text-4xl font-extrabold text-white">5.0</span>
              <span>
                <Stars rating={5} />
                <span className="mt-1 block text-xs text-white/60">Based on Rated on Google</span>
              </span>
            </div>
          </div>
        </div>
        <div className="mt-14">
          <TestimonialMarquee />
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading eyebrow="FAQs" title="Questions? We've got answers" />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 transition open:shadow-lg open:shadow-navy-900/5 open:ring-brand-blue/30 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-slate-400 transition group-open:rotate-180 group-open:text-brand-blue" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------------- QUOTE CTA ---------------- */}
      <section className="px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="bg-hero relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] lg:grid-cols-2">
          <div className="bg-grid absolute inset-0" />
          <div className="relative p-8 text-white sm:p-12">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Need equipment urgently? <span className="text-gradient">We&apos;re here 24×7.</span>
            </h2>
            <p className="mt-4 text-white/70">
              Share your requirement and get the best rent or purchase price within minutes.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10"><Phone className="size-4" /></span>
                <a href={telLink} className="font-semibold hover:text-brand-teal">{site.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10"><MapPin className="size-4" /></span>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-teal">
                  {site.address.line1}, {site.address.line2}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10"><Clock className="size-4" /></span>
                {site.hours}
              </li>
            </ul>
          </div>
          <div id="quote-home" className="relative m-3 rounded-[1.6rem] bg-white p-6 sm:m-4 sm:p-8">
            <h3 className="text-xl font-extrabold text-navy-900">Request a free quote</h3>
            <p className="mb-6 mt-1 text-sm text-slate-500">Fill in your details and we&apos;ll call you back.</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
