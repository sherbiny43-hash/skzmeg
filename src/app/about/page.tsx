import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "SKZM was built from the idea that streetwear should feel personal. Not mass-produced, not predictable, not made for everyone.",
};

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Image
          src="/brand/about-hero.jpg"
          alt="SKZM studio"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/60" />
        <div className="relative z-10 h-full flex flex-col justify-end mx-auto max-w-[1600px] px-5 sm:px-8 pb-16">
          <h1 className="font-display text-[14vw] sm:text-8xl text-bone uppercase tracking-tight">
            About SKZM
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-5 sm:px-8 pt-20 sm:pt-28">
        <div className="space-y-8 font-display text-2xl sm:text-4xl leading-tight text-bone uppercase">
          <p>SKZM was built from the idea that streetwear should feel personal.</p>
          <div className="text-ash">
            <p>Not mass-produced.</p>
            <p>Not predictable.</p>
            <p>Not made for everyone.</p>
          </div>
          <p>
            We create limited pieces designed around attitude, identity and
            individuality.
          </p>
          <p className="text-blood">This is SKZM.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 sm:px-8 mt-24 sm:mt-32 grid sm:grid-cols-2 gap-4">
        <div className="relative aspect-[4/5] overflow-hidden bg-panel">
          <Image
            src="/brand/statement-bg.jpg"
            alt="SKZM editorial"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-panel">
          <Image
            src="/brand/collection-bg.jpg"
            alt="SKZM editorial"
            fill
            className="object-cover"
          />
        </div>
      </section>
    </div>
  );
}
