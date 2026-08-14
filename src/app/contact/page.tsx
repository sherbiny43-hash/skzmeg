import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SKZM. Support, press and general inquiries.",
};

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3–7 business days. Express options are available at checkout. All orders ship tracked, worldwide.",
  },
  {
    q: "What is your returns policy?",
    a: "Unworn items with tags attached can be returned within 14 days of delivery. Limited drop pieces are final sale once a size sells out and is not restocked.",
  },
  {
    q: "Do you restock sold-out sizes?",
    a: "Rarely. SKZM produces in limited runs by design — once a size or color is gone, it's usually gone for good.",
  },
  {
    q: "How do SKZM pieces fit?",
    a: "Most pieces are cut oversized. Check the size guide on each product page for exact measurements before ordering.",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <h1 className="font-display text-4xl sm:text-6xl text-bone uppercase tracking-tight mb-14 sm:mb-20">
          Contact
        </h1>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-ash text-sm mb-10 max-w-md leading-relaxed">
              Questions about an order, a collab pitch, or press inquiry —
              send it over and we&rsquo;ll get back to you within 2 business
              days.
            </p>
            <ContactForm />

            <div className="mt-14 flex flex-col gap-2">
              <a
                href="mailto:support@skzm.com"
                className="font-mono text-sm text-bone hover:text-blood transition-colors"
              >
                support@skzm.com
              </a>
              <a
                href="https://instagram.com/skzm"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm text-ash hover:text-bone transition-colors"
              >
                @skzm on Instagram
              </a>
            </div>
          </div>

          <div id="faq" className="scroll-mt-28">
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-blood mb-6">
              FAQ
            </h2>
            <div className="border-t border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="font-body text-bone text-sm sm:text-base pr-4">
                      {f.q}
                    </span>
                    <span className="text-ash text-lg group-open:rotate-45 transition-transform shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="text-ash text-sm leading-relaxed mt-3">{f.a}</p>
                </details>
              ))}
            </div>

            <div id="shipping" className="scroll-mt-28 mt-14">
              <h2 className="font-mono text-xs uppercase tracking-widest2 text-blood mb-4">
                Shipping
              </h2>
              <p className="text-ash text-sm leading-relaxed">
                Standard shipping 3–7 business days worldwide. Express
                shipping available at checkout. You&rsquo;ll receive tracking
                as soon as your order ships.
              </p>
            </div>

            <div id="returns" className="scroll-mt-28 mt-10">
              <h2 className="font-mono text-xs uppercase tracking-widest2 text-blood mb-4">
                Returns
              </h2>
              <p className="text-ash text-sm leading-relaxed">
                Unworn items with tags may be returned within 14 days of
                delivery. Limited drop pieces are final sale once sold out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
