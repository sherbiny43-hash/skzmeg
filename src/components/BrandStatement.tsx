import Image from "next/image";

export default function BrandStatement() {
  return (
    <section className="relative py-28 sm:py-40 overflow-hidden bg-void">
      <Image
        src="/brand/statement-bg.jpg"
        alt=""
        fill
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-6">
          The Manifesto
        </p>
        <h2 className="font-display text-[13vw] sm:text-7xl lg:text-8xl leading-[0.9] text-bone uppercase tracking-tight">
          Not Made
          <br />
          For Everyone.
        </h2>
        <p className="font-body text-base sm:text-lg text-ash max-w-xl mx-auto mt-8 leading-relaxed">
          SKZM is an independent streetwear label built around individuality,
          movement and self-expression. Every piece is designed to feel
          different, limited and personal.
        </p>
      </div>
    </section>
  );
}
