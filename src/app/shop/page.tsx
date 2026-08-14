"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Product, Category } from "@/lib/types";
import ProductGrid from "@/components/ProductGrid";
import { Suspense } from "react";

const categories: Category[] = ["TEES", "HOODIES", "CAPS", "SHORTS", "ACCESSORIES"];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as Category | null;
  const initialFilter = searchParams.get("filter");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category | "ALL">(
    initialCategory ?? "ALL"
  );
  const [newOnly, setNewOnly] = useState(initialFilter === "new");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products ?? []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "ALL") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (newOnly) {
      list = list.filter((p) => p.isNewDrop);
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, newOnly, sort]);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="mb-10 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-3">
            {filtered.length} {filtered.length === 1 ? "Piece" : "Pieces"}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-bone uppercase tracking-tight">
            Shop
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-6 border-b border-line">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("ALL")}
              className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2 border transition-colors ${
                activeCategory === "ALL"
                  ? "bg-bone text-void border-bone"
                  : "border-line text-ash hover:border-bone/50 hover:text-bone"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2 border transition-colors ${
                  activeCategory === c
                    ? "bg-bone text-void border-bone"
                    : "border-line text-ash hover:border-bone/50 hover:text-bone"
                }`}
              >
                {c}
              </button>
            ))}
            <button
              onClick={() => setNewOnly((v) => !v)}
              className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2 border transition-colors ${
                newOnly
                  ? "bg-blood text-bone border-blood"
                  : "border-line text-ash hover:border-bone/50 hover:text-bone"
              }`}
            >
              New Drop
            </button>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="bg-transparent border border-line text-bone text-xs font-mono uppercase tracking-widest2 px-4 py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
          >
            <option className="bg-panel" value="featured">Featured</option>
            <option className="bg-panel" value="price-asc">Price: Low to High</option>
            <option className="bg-panel" value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <p className="font-mono text-sm text-ash uppercase tracking-widest2 py-16 text-center">
            Loading…
          </p>
        ) : (
          <ProductGrid products={filtered} />
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-ash">Loading…</div>}>
      <ShopContent />
    </Suspense>
  );
}
