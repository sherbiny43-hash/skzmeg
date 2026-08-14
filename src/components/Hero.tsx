import Link from "next/link";
import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-void">
      {/* Background campaign image — REPLACE /public/brand/hero-bg.jpg with real photo/video still */}
      <Image
        src="/brand/hero-bg.jpg"
        alt="SKZM campaign"
        fill
        priority
        className="object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-transparent to-void/40" />

      {/* Watermark logo mark */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none select-none">
        <Image
          src="/brand/skzm-logo-white.png"
          alt=""
          width={640}
          height={600}
          className="w-[60vw] max-w-[700px] h-auto"
        />
      </div>

      <div className="relative z-10 h-full mx-auto max-w-[1600px] px-5 sm:px-8 flex flex-col justify-end pb-16 sm:pb-24">
        <p className="font-mono text-[11px] sm:text-xs uppercase tracking-widest2 text-blood mb-4 sm:mb-6 animate-fadeUp">
          Drop 001 — Now Live
        </p>
        <h1 className="font-display leading-[0.85] text-bone text-[20vw] sm:text-[14vw] lg:text-[11rem] tracking-tight animate-fadeUp [animation-delay:120ms]">
          SKZM
        </h1>
        <div className="flex items-center gap-3 mt-4 sm:mt-6 animate-fadeUp [animation-delay:220ms]">
          <span className="h-px w-10 sm:w-16 bg-bone/50" />
          <p className="font-mono text-sm sm:text-lg uppercase tracking-widest2 text-bone/90">
            Built Different.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-8 sm:mt-10 animate-fadeUp [animation-delay:320ms]">
          <Link href="/shop?filter=new">
            <Button variant="primary">Shop The Drop</Button>
          </Link>
          <Link href="/collection/drop-001">
            <Button variant="secondary">Explore Collection</Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 right-5 sm:right-8 z-10 hidden sm:flex items-center gap-2 text-ash font-mono text-[10px] uppercase tracking-widest2 animate-fadeUp [animation-delay:420ms]">
        <span className="h-8 w-px bg-ash/40 animate-pulse" />
        Scroll
      </div>
    </section>
  );
}
