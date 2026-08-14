"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import Button from "@/components/Button";

export default function CheckoutPage() {
  const { lines, subtotal, getProduct } = useCart();

  return (
    <div className="pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <h1 className="font-display text-4xl sm:text-5xl text-bone uppercase tracking-tight mb-4">
          Checkout
        </h1>

        <div className="border border-blood/40 bg-blood/5 px-5 py-4 mb-10">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
            Payment Not Yet Connected
          </p>
          <p className="text-sm text-ash leading-relaxed">
            This checkout page is intentionally not processing real payments
            yet. Connect a real payment provider before launch:
          </p>
          <ul className="text-sm text-ash leading-relaxed list-disc list-inside mt-2 space-y-1">
            <li>
              <strong className="text-bone">Shopify</strong> — the fastest
              path. Move this product catalog into a Shopify store and hand
              off checkout to Shopify Checkout, or keep this frontend and use
              the Storefront API with Shopify handling payment, tax and
              fulfillment.
            </li>
            <li>
              <strong className="text-bone">Stripe</strong> — for a fully
              custom flow, add Stripe Checkout or Stripe Elements here, plus
              a backend (API route + database) to create orders, manage
              inventory and handle webhooks.
            </li>
          </ul>
        </div>

        {lines.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ash mb-6">Your bag is empty.</p>
            <Link href="/shop">
              <Button variant="primary">Shop The Drop</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest2 text-ash mb-6">
                Shipping Information
              </h2>
              <form className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    placeholder="First Name"
                    className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                  />
                  <input
                    placeholder="Last Name"
                    className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                  />
                </div>
                <input
                  placeholder="Email"
                  type="email"
                  className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                />
                <input
                  placeholder="Address"
                  className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                />
                <div className="grid sm:grid-cols-3 gap-4">
                  <input
                    placeholder="City"
                    className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                  />
                  <input
                    placeholder="State"
                    className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                  />
                  <input
                    placeholder="ZIP"
                    className="bg-transparent border border-line px-4 py-3 text-sm text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
                  />
                </div>

                <h2 className="font-mono text-xs uppercase tracking-widest2 text-ash mt-6 mb-2">
                  Payment
                </h2>
                <div className="border border-line px-4 py-6 text-sm text-ash text-center">
                  Payment provider not connected — see notice above.
                </div>

                <Button type="button" variant="primary" disabled className="mt-2">
                  Complete Order
                </Button>
              </form>
            </div>

            <div className="border border-line p-6 h-fit">
              <h2 className="font-mono text-xs uppercase tracking-widest2 text-ash mb-6">
                Order Summary
              </h2>
              <ul className="flex flex-col gap-4 mb-6">
                {lines.map((line, i) => {
                  const product = getProduct(line.slug);
                  if (!product) return null;
                  return (
                    <li key={i} className="flex gap-3">
                      <div className="relative w-16 h-20 bg-void shrink-0 overflow-hidden">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <p className="text-xs text-bone uppercase">{product.name}</p>
                        <p className="font-mono text-[10px] text-ash uppercase tracking-widest2">
                          {line.color} / {line.size} × {line.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-bone self-center">
                        {formatPrice(product.price * line.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-line pt-4 flex flex-col gap-2 font-mono text-sm">
                <div className="flex justify-between text-ash">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-ash">
                  <span>Shipping</span>
                  <span>Calculated at payment</span>
                </div>
                <div className="flex justify-between text-bone text-base pt-2 border-t border-line mt-2">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
