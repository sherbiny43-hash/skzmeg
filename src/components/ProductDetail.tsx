"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import { useRouter } from "next/navigation";
import Button from "./Button";
import Modal from "./Modal";
import SizeGuide from "./SizeGuide";

export default function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [openInfo, setOpenInfo] = useState<string | null>("details");
  const { addLine, openCart } = useCart();
  const router = useRouter();

  const lowStock = product.inventory < 15;

  const handleAdd = () => {
    addLine({ slug: product.slug, size, color, quantity });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleBuyNow = () => {
    addLine({ slug: product.slug, size, color, quantity });
    router.push("/checkout");
  };

  const infoSections = [
    { id: "details", label: "Product Details", content: (
      <ul className="list-disc list-inside space-y-1.5 text-sm text-ash">
        {product.details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    )},
    { id: "materials", label: "Materials", content: (
      <p className="text-sm text-ash leading-relaxed">{product.materials}</p>
    )},
    { id: "fit", label: "Fit Information", content: (
      <p className="text-sm text-ash leading-relaxed">{product.fit}</p>
    )},
    { id: "shipping", label: "Shipping", content: (
      <p className="text-sm text-ash leading-relaxed">
        Standard shipping 3–7 business days. Express options available at
        checkout. Every SKZM order ships tracked, worldwide.
      </p>
    )},
    { id: "returns", label: "Returns", content: (
      <p className="text-sm text-ash leading-relaxed">
        Unworn items with tags may be returned within 14 days of delivery.
        Limited drop pieces are final sale once restock has sold out.
      </p>
    )},
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] bg-panel overflow-hidden mb-3">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
            {lowStock && (
              <span className="absolute top-4 left-4 bg-blood/90 text-bone text-[10px] font-mono uppercase tracking-widest2 px-3 py-1.5">
                Only {product.inventory} Left
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-24 shrink-0 overflow-hidden border transition-colors ${
                    activeImage === i ? "border-bone" : "border-line"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:pt-2">
          <p className="font-mono text-xs uppercase tracking-widest2 text-ash mb-3">
            {product.category}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-bone uppercase tracking-tight mb-3">
            {product.name}
          </h1>
          <p className="font-mono text-xl text-bone mb-6">{formatPrice(product.price)}</p>
          <p className="text-sm text-ash leading-relaxed mb-8 max-w-md">
            {product.description}
          </p>

          {/* Color selector */}
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-widest2 text-ash mb-3">
              Color — {color}
            </p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2 border transition-colors ${
                    color === c
                      ? "bg-bone text-void border-bone"
                      : "border-line text-ash hover:border-bone/50 hover:text-bone"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-xs uppercase tracking-widest2 text-ash">
                Size — {size}
              </p>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="font-mono text-xs uppercase tracking-widest2 text-ash underline underline-offset-4 hover:text-bone"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2.5 border min-w-[3rem] transition-colors ${
                    size === s
                      ? "bg-bone text-void border-bone"
                      : "border-line text-ash hover:border-bone/50 hover:text-bone"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest2 text-ash mb-3">
              Quantity
            </p>
            <div className="inline-flex items-center border border-line">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 text-bone hover:bg-line transition-colors"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-12 text-center font-mono text-sm text-bone">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 text-bone hover:bg-line transition-colors"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-10">
            <button
              onClick={handleAdd}
              className={`relative overflow-hidden px-8 py-4 text-xs font-mono uppercase tracking-widest2 transition-all duration-300 ${
                justAdded
                  ? "bg-blood text-bone"
                  : "bg-bone text-void hover:bg-blood hover:text-bone"
              }`}
            >
              {justAdded ? "Added To Bag ✓" : "Add To Cart"}
            </button>
            <Button variant="secondary" onClick={handleBuyNow}>
              Buy Now
            </Button>
          </div>

          {/* Accordion info */}
          <div className="border-t border-line">
            {infoSections.map((section) => (
              <div key={section.id} className="border-b border-line">
                <button
                  onClick={() =>
                    setOpenInfo(openInfo === section.id ? null : section.id)
                  }
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="font-mono text-xs uppercase tracking-widest2 text-bone">
                    {section.label}
                  </span>
                  <span className="text-ash text-lg">
                    {openInfo === section.id ? "−" : "+"}
                  </span>
                </button>
                {openInfo === section.id && (
                  <div className="pb-4 animate-fadeUp">{section.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        title="Size Guide"
      >
        <SizeGuide />
      </Modal>
    </div>
  );
}
