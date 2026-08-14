import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-void">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 sm:gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Image
              src="/brand/skzm-logo-white.png"
              alt="SKZM"
              width={40}
              height={38}
              className="h-9 w-auto mb-4 opacity-90"
            />
            <p className="text-ash text-sm leading-relaxed max-w-[220px]">
              Independent streetwear. Built different, made for the few.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest2 text-bone mb-4">
              Shop
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-ash">
              <li><Link href="/shop" className="hover:text-bone transition-colors">Shop</Link></li>
              <li><Link href="/shop?filter=new" className="hover:text-bone transition-colors">New Drop</Link></li>
              <li><Link href="/collection/drop-001" className="hover:text-bone transition-colors">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest2 text-bone mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-ash">
              <li><Link href="/about" className="hover:text-bone transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-bone transition-colors">Contact</Link></li>
              <li><Link href="/contact#faq" className="hover:text-bone transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest2 text-bone mb-4">
              Support
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-ash">
              <li><Link href="/contact#shipping" className="hover:text-bone transition-colors">Shipping</Link></li>
              <li><Link href="/contact#returns" className="hover:text-bone transition-colors">Returns</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="font-mono text-[11px] text-ash uppercase tracking-widest2">
            © 2026 SKZM. All Rights Reserved.
          </p>
          <div className="flex gap-6 font-mono text-[11px] uppercase tracking-widest2 text-ash">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
              Instagram
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-bone transition-colors">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
