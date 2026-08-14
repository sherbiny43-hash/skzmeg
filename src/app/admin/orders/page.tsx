"use client";

import { formatPrice } from "@/lib/format";
import { Order } from "@/lib/orderTypes";

// Sample structure shown so you can see exactly how real orders will
// look once checkout is connected to Shopify or Stripe + a database.
// Delete this array once real orders are flowing in.
const sampleOrders: Order[] = [
  {
    id: "SKZM-00124",
    createdAt: "2026-08-09T14:32:00Z",
    customerName: "Sample Customer",
    customerEmail: "customer@example.com",
    items: [
      { slug: "flame-hoodie", name: "SKZM FLAME HOODIE", size: "L", color: "Black", quantity: 1, price: 85 },
    ],
    subtotal: 85,
    status: "paid",
  },
];

const statusStyles: Record<Order["status"], string> = {
  pending: "text-ash",
  paid: "text-bone",
  fulfilled: "text-blood",
  cancelled: "text-ash line-through",
};

export default function AdminOrdersPage() {
  const orders: Order[] = []; // real orders will be fetched here once connected

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-bone uppercase tracking-tight mb-2">
        Orders
      </h1>
      <p className="text-ash text-sm mb-8">
        {orders.length} order{orders.length === 1 ? "" : "s"}
      </p>

      <div className="border border-blood/40 bg-blood/5 px-6 py-5 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
          No real orders yet
        </p>
        <p className="text-sm text-ash leading-relaxed mb-4">
          Your checkout isn&rsquo;t connected to a real payment provider, so
          there&rsquo;s nothing to show here for real. Once you connect
          Shopify or Stripe (see README → Connect real checkout), orders will
          appear in a table exactly like the sample below.
        </p>
      </div>

      <p className="font-mono text-[11px] uppercase tracking-widest2 text-ash mb-3">
        Example — what this will look like
      </p>
      <div className="overflow-x-auto opacity-60">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-line font-mono text-[11px] uppercase tracking-widest2 text-ash">
              <th className="py-3 pr-4">Order</th>
              <th className="py-3 pr-4">Customer</th>
              <th className="py-3 pr-4">Items</th>
              <th className="py-3 pr-4">Total</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {sampleOrders.map((o) => (
              <tr key={o.id} className="border-b border-line/50">
                <td className="py-3 pr-4 text-sm font-mono text-bone">{o.id}</td>
                <td className="py-3 pr-4 text-sm text-bone">
                  {o.customerName}
                  <br />
                  <span className="text-ash text-xs">{o.customerEmail}</span>
                </td>
                <td className="py-3 pr-4 text-xs text-ash">
                  {o.items.map((i) => `${i.name} (${i.color}/${i.size}) ×${i.quantity}`).join(", ")}
                </td>
                <td className="py-3 pr-4 text-sm font-mono text-bone">{formatPrice(o.subtotal)}</td>
                <td className={`py-3 pr-4 text-xs font-mono uppercase tracking-widest2 ${statusStyles[o.status]}`}>
                  {o.status}
                </td>
                <td className="py-3 text-xs text-ash">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
