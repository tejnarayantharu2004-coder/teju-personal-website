import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/tpt-brand-logo.png"
            alt="Tejnarayan Prasad Tharu logo"
            width={538}
            height={99}
            className="h-12 w-auto max-w-[260px] object-contain"
          />
          <div>
            <p className="font-semibold text-white">Tejnarayan Prasad Tharu</p>
            <p className="text-sm text-stone-400">Meta Ads Expert | TPT</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="https://wa.me/9779804424395"
            className="inline-flex items-center rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-2 text-[#7cf0a6] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-black"
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="mailto:tejnarayan1667@gmail.com"
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-stone-300 transition hover:border-[#d4af37]/50 hover:text-[#f0cf68]"
          >
            <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
            Email
          </a>
          <a href="https://www.facebook.com/share/18PLNMqeMb/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#1877F2]/35 bg-[#1877F2]/10 px-4 py-2 text-[#8dbdff] transition hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white">
            Facebook
          </a>
          <a href="https://www.linkedin.com/in/tejnarayan?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#0A66C2]/35 bg-[#0A66C2]/10 px-4 py-2 text-[#8bbff2] transition hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
