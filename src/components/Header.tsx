"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./BrandIcons";
import { site, telLink, whatsappLink } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="hidden bg-navy-950 text-xs text-white/70 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-brand-teal" /> {site.hours}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-brand-teal" /> Sanitised & tested equipment
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-semibold text-brand-amber">
            <span className="size-1.5 animate-pulse rounded-full bg-brand-amber" />
            {site.emergency}
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-navy-900/90 shadow-xl shadow-navy-950/30 backdrop-blur-xl"
            : "border-transparent bg-navy-900"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={telLink}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white hover:text-brand-teal"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white/10">
                <Phone className="size-4" />
              </span>
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact#quote"
              className="rounded-full bg-gradient-to-r from-brand-orange to-brand-amber px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-orange/30 transition hover:-translate-y-0.5 hover:shadow-brand-orange/50"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telLink}
              aria-label="Call us"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white"
            >
              <Phone className="size-[18px]" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-navy-900 p-6 shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3.5 text-lg font-semibold transition ${
                  isActive(item.href) ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-3">
            <Link
              href="/contact#quote"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber py-3.5 text-center font-bold text-white"
            >
              Request a Quote
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-bold text-white"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
            <p className="pt-2 text-center text-xs text-white/50">{site.hours}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
