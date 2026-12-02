import Image from "next/image";
import Link from "next/link";

export function Logo({ subtitle = true }: { subtitle?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MHC home">
      <span className="relative size-11 overflow-hidden rounded-xl ring-1 ring-white/15 shadow-lg shadow-black/30 sm:size-12">
        <Image
          src="/images/mhc-logo.jpg"
          alt="MHC logo"
          fill
          sizes="48px"
          priority
          className="scale-[1.45] object-cover transition-transform duration-500 group-hover:scale-[1.55]"
        />
      </span>
      <span className="leading-tight">
        <span className="block text-2xl font-extrabold tracking-tight text-white">MHC</span>
        {subtitle && (
          <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-teal sm:text-[11px]">
            Medical Equipment
          </span>
        )}
      </span>
    </Link>
  );
}
