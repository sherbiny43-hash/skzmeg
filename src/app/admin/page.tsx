"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { Product } from "@/lib/types";

export default function AdminOverview() {
  const [productCount, setProductCount] = useState(0);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [catalogValue, setCatalogValue] = useState(0);
  const [databaseConnected, setDatabaseConnected] = useState(true);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        const products: Product[] = data.products ?? [];
        setProductCount(products.length);
        setLowStockCount(products.filter((p) => p.inventory < 15).length);
        setCatalogValue(
          products.reduce((sum, p) => sum + p.price * p.inventory, 0)
        );
        setDatabaseConnected(data.databaseConnected ?? false);
        setDiagnosticError(data.diagnosticError ?? data.error ?? null);
      });
  }, []);

  const stats = [
    { label: "Products Live", value: productCount },
    { label: "Low Stock Alerts", value: lowStockCount },
    { label: "Orders (last 30 days)", value: "—" },
    { label: "Catalog Inventory Value", value: formatPrice(catalogValue) },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-bone uppercase tracking-tight mb-2">
        Overview
      </h1>
      <p className="text-ash text-sm mb-10">
        Welcome back. Here&rsquo;s the current state of SKZM.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {stats.map((s) => (
          <div key={s.label} className="border border-line p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-3">
              {s.label}
            </p>
            <p className="font-display text-2xl text-bone">{s.value}</p>
          </div>
        ))}
      </div>

      {diagnosticError && (
        <div className="border border-blood/40 bg-blood/5 px-6 py-5 mb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
            Database error — this is why products aren&rsquo;t showing
          </p>
          <p className="text-sm text-bone leading-relaxed font-mono">
            {diagnosticError}
          </p>
          <p className="text-sm text-ash leading-relaxed mt-2">
            Copy this exact message and send it to whoever is helping you set
            this up — it tells them precisely what to fix in Supabase.
          </p>
        </div>
      )}

      {!databaseConnected && (
        <div className="border border-blood/40 bg-blood/5 px-6 py-5 mb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
            Database not connected
          </p>
          <p className="text-sm text-ash leading-relaxed">
            Make sure your Supabase environment variables are set in Vercel
            and the <code className="text-bone">products</code> table
            exists. Until then, product edits may not persist reliably. See
            README.md for full steps.
          </p>
        </div>
      )}

      <div className="border border-blood/40 bg-blood/5 px-6 py-5 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
          Orders are not connected yet
        </p>
        <p className="text-sm text-ash leading-relaxed">
          Your checkout page isn&rsquo;t wired up to a real payment provider
          yet, so no real orders exist for this dashboard to show. Once you
          connect Shopify or Stripe (see README), real orders will start
          appearing in the{" "}
          <Link href="/admin/orders" className="text-bone underline underline-offset-4">
            Orders tab
          </Link>
          .
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/admin/products"
          className="border border-line p-6 hover:border-bone/50 transition-colors group"
        >
          <p className="font-display text-xl text-bone uppercase mb-2">
            Manage Products →
          </p>
          <p className="text-ash text-sm">
            Add, edit, or remove pieces from the SKZM catalog.
          </p>
        </Link>
        <Link
          href="/admin/orders"
          className="border border-line p-6 hover:border-bone/50 transition-colors group"
        >
          <p className="font-display text-xl text-bone uppercase mb-2">
            View Orders →
          </p>
          <p className="text-ash text-sm">
            Track and manage customer orders once checkout is connected.
          </p>
        </Link>
      </div>
    </div>
  );
}
