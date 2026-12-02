import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { telLink, whatsappLink } from "@/lib/site";

export function FloatingActions() {
  return (
    <>
      {/* Desktop: floating WhatsApp bubble */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden size-14 animate-pulse-ring place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 md:grid"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      {/* Mobile: sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-900/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={telLink}
            className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2 text-[11px] font-semibold text-white"
          >
            <Phone className="size-5" />
            Call Now
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-xl bg-[#25D366] py-2 text-[11px] font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <Link
            href="/contact#quote"
            className="flex flex-col items-center gap-1 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber py-2 text-[11px] font-semibold text-white"
          >
            <FileText className="size-5" />
            Get Quote
          </Link>
        </div>
      </div>
    </>
  );
}
