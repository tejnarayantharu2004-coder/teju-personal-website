import Image from "next/image";
import { CalendarDays, MessageCircle } from "lucide-react";

const navItems = [
  { label: "System", href: "#solution" },
  { label: "Results", href: "#proof" },
  { label: "Cases", href: "#cases" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#book-call" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b0b]/78 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a href="#top" className="flex items-center gap-3" aria-label="TPT home">
          <Image
            src="/tpt-brand-logo.png"
            alt="Tejnarayan Prasad Tharu TPT logo"
            width={538}
            height={99}
            className="h-9 w-auto max-w-[170px] object-contain sm:h-12 sm:max-w-[270px]"
            priority
          />
        </a>

        <div className="hidden items-center gap-7 text-sm text-stone-300 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#f0cf68]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/9779804424395?text=Hi%20TPT%2C%20I%20want%20to%20discuss%20Meta%20Ads."
            className="hidden h-10 items-center justify-center rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-4 text-sm font-semibold text-[#7cf0a6] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-black sm:inline-flex"
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="#book-call"
            className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#c9a44c] via-[#d4af37] to-[#b8962e] px-4 text-sm font-bold text-black shadow-[0_12px_35px_rgba(212,175,55,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(212,175,55,0.34)]"
          >
            <CalendarDays className="mr-2 h-4 w-4" aria-hidden="true" />
            Book a Free Strategy Call
          </a>
        </div>
      </nav>
    </header>
  );
}
