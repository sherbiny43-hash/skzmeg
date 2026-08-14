import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import Button from "./Button";

export default function CollectionSection({ items }: { items: Product[] }) {
  return (
    <section className="relative py-20 sm:py-28 border-t border-line">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="relative overflow-hidden mb-14 sm:mb-16 min-h-[280px] sm:min-h-[380px] flex items-center">
          <Image
            src="/brand/collection-bg.jpg"
            alt="SKZM / 001 lookbook"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-void/60" />
          <div className="relative z-10 px-6 sm:px-14 py-16">
            <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-4">
              The First Drop.
            </p>
            <h2 className="font-display text-5xl sm:text-7xl text-bone uppercase tracking-tight mb-6">
              SKZM / 001
            </h2>
            <Link href="/collection/drop-001">
              <Button variant="primary">View Collection</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
