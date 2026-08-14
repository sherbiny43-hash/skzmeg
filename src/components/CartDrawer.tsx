"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import Button from "./Button";
import { useEffect } from "react";

export default function CartDrawer() {
  const { lines, isOpen, closeCart, removeLine, updateQuantity, subtotal, getProduct } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-[90] ${
        isOpen ? "visible" : "invisible"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        aria-label="Close cart"
        onClick={closeCart}
        className={`absolute inset-0 bg-void/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[440px] bg-panel border-l border-line flex flex-col transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h2 className="font-display text-lg uppercase tracking-wide text-bone">
            Your Bag ({lines.reduce((s, l) => s + l.quantity, 0)})
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-bone/70 hover:text-bone text-2xl leading-none w-8 h-8 flex items-center justify-center"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <p className="text-ash text-sm">Your bag is empty.</p>
              <Link href="/shop" onClick={closeCart}>
                <Button variant="secondary">Shop The Drop</Button>
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {lines.map((line, i) => {
                const product = getProduct(line.slug);
                if (!product) return null;
                return (
                  <li key={`${line.slug}-${line.size}-${line.color}-${i}`} className="flex gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={closeCart}
                      className="relative w-20 h-24 bg-void shrink-0 overflow-hidden"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-bone uppercase">{product.name}</p>
                        <button
                          onClick={() => removeLine(i)}
                          aria-label="Remove item"
                          className="text-ash hover:text-blood text-lg leading-none shrink-0"
                        >
                          ×
                        </button>
                      </div>
                      <p className="font-mono text-[11px] text-ash uppercase tracking-widest2 mt-1">
                        {line.color} / {line.size}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-line">
                          <button
                            onClick={() => updateQuantity(i, line.quantity - 1)}
                            className="w-7 h-7 text-bone hover:bg-line transition-colors"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-mono text-sm text-bone">
                            {line.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(i, line.quantity + 1)}
                            className="w-7 h-7 text-bone hover:bg-line transition-colors"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono text-sm text-bone">
                          {formatPrice(product.price * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-6 py-6">
            <div className="flex items-center justify-between mb-4 font-mono text-sm text-bone">
              <span className="uppercase tracking-widest2 text-ash">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[11px] text-ash mb-4">
              Shipping and taxes calculated at checkout.
            </p>
            <Link href="/checkout" onClick={closeCart}>
              <Button variant="primary" className="w-full">
                Checkout
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
