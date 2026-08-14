"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const { addLine } = useCart();
  const [hovered, setHovered] = useState(false);
  const lowStock = product.inventory < 15;
  const secondImage = product.images[1] ?? product.images[0];

  const quickAdd = () => {
    addLine({
      slug: product.slug,
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1,
    });
  };

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-panel"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-all duration-700 ease-out ${
            hovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Image
          src={secondImage}
          alt=""
          fill
          className={`object-cover transition-all duration-700 ease-out ${
            hovered ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {lowStock && (
          <span className="absolute top-3 left-3 bg-blood/90 text-bone text-[10px] font-mono uppercase tracking-widest2 px-2 py-1">
            Low Stock
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            quickAdd();
          }}
          className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-bone text-void text-xs font-mono uppercase tracking-widest2 py-3 hidden sm:block"
        >
          Quick Add
        </button>
      </Link>

      <div className="mt-4 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-body text-sm text-bone uppercase tracking-wide">
            {product.name}
          </h3>
          <span className="font-mono text-sm text-bone shrink-0">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="font-mono text-[11px] text-ash uppercase tracking-widest2">
          {product.colors.join(" / ")}
        </p>
        <div className="flex items-center gap-3 mt-2 sm:hidden">
          <button
            onClick={quickAdd}
            className="text-[11px] font-mono uppercase tracking-widest2 border border-bone/40 px-3 py-2 text-bone"
          >
            Quick Add
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="text-[11px] font-mono uppercase tracking-widest2 text-ash underline underline-offset-4"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
