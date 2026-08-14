import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/CategorySection";
import BrandStatement from "@/components/BrandStatement";
import CollectionSection from "@/components/CollectionSection";
import Newsletter from "@/components/Newsletter";
import { getNewDrop, getDrop001 } from "@/lib/store";
import Link from "next/link";
import Button from "@/components/Button";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [newDrop, drop001] = await Promise.all([getNewDrop(), getDrop001()]);

  return (
    <>
      <Hero />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-3">
                Limited — While Stock Lasts
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-bone uppercase tracking-tight">
                The New Drop
              </h2>
            </div>
            <Link href="/shop?filter=new" className="shrink-0">
              <Button variant="secondary">View All</Button>
            </Link>
          </div>
          <ProductGrid products={newDrop.slice(0, 6)} />
        </div>
      </section>

      <CategorySection />
      <BrandStatement />
      <CollectionSection items={drop001.slice(0, 4)} />
      <Newsletter />
    </>
  );
}
