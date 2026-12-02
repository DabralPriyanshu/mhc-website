import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { products } from "@/lib/products";
import { mapsLink, site, telLink, whatsappLink } from "@/lib/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon, hover: "hover:bg-gradient-to-br hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af]" },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon, hover: "hover:bg-[#1877F2]" },
    { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon, hover: "hover:bg-[#25D366]" },
  ];
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {items.map(({ href, label, Icon, hover }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 ${hover}`}
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 text-white/70 md:pb-0">
      <div className="h-1 w-full bg-gradient-to-r from-brand-teal via-brand-blue to-brand-orange" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed">
            Your trusted partner for home healthcare. Medical equipment on rent and sale, with fast delivery,
            expert setup and round-the-clock support.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Products</h4>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {products.slice(0, 7).map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="transition hover:text-brand-teal">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Quick links</h4>
          <ul className="mt-5 grid gap-2.5 text-sm">
            <li><Link href="/" className="hover:text-brand-teal">Home</Link></li>
            <li><Link href="/products" className="hover:text-brand-teal">All Products</Link></li>
            <li><Link href="/#reviews" className="hover:text-brand-teal">Customer Reviews</Link></li>
            <li><Link href="/#faq" className="hover:text-brand-teal">FAQs</Link></li>
            <li><Link href="/contact" className="hover:text-brand-teal">Contact Us</Link></li>
            <li><Link href="/contact#quote" className="hover:text-brand-teal">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Visit our store</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-teal" />
                <span>{site.address.line1}<br />{site.address.line2}</span>
              </a>
            </li>
            <li>
              <a href={telLink} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-teal" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 [overflow-wrap:anywhere] hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-teal" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand-teal" /> {site.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs sm:flex-row">
          <p>© 2026 {site.fullName}. All rights reserved.</p>
          <p className="text-white/40">Equipment should be used as advised by your doctor.</p>
        </div>
      </div>
    </footer>
  );
}
