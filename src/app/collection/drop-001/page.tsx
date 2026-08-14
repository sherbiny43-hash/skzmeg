import Image from "next/image";
import { Metadata } from "next";
import { getDrop001 } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SKZM / 001 — The First Drop",
  description:
    "SKZM / 001 is the first collection from SKZM. Limited pieces designed around attitude, identity and individuality.",
};

export default async function Drop001Page() {
  const items = await getDrop001();

  return (
    <div className="pb-24">
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src="/brand/collection-bg.jpg"
          alt="SKZM / 001"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-void/70" />
        <div className="relative z-10 h-full flex flex-col justify-end mx-auto max-w-[1600px] px-5 sm:px-8 pb-16">
          <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-4">
            The First Drop.
          </p>
          <h1 className="font-display text-[16vw] sm:text-8xl lg:text-9xl leading-[0.85] text-bone uppercase tracking-tight">
            SKZM / 001
          </h1>
          <p className="text-ash max-w-md mt-6 text-sm sm:text-base leading-relaxed">
            The collection that opened SKZM. {items.length} pieces, produced in
            limited quantity and not restocked once sold out.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 mt-16 sm:mt-20">
        <ProductGrid products={items} />
      </div>
    </div>
  );
}
