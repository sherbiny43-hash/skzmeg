"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import AdminGate from "@/components/AdminGate";

const navItems = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AdminGate>
      <div className="min-h-screen bg-void flex flex-col lg:flex-row">
        <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-line px-5 py-6 lg:min-h-screen">
          <Link href="/" className="flex items-center gap-2 mb-10">
            <Image
              src="/brand/skzm-logo-white.png"
              alt="SKZM"
              width={28}
              height={26}
              className="h-6 w-auto"
            />
            <span className="font-display text-sm tracking-widest2 text-bone">
              SKZM ADMIN
            </span>
          </Link>
          <nav className="flex lg:flex-col gap-2 flex-wrap">
            {navItems.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-mono uppercase tracking-widest2 px-4 py-2.5 transition-colors ${
                    active
                      ? "bg-bone text-void"
                      : "text-ash hover:text-bone hover:bg-panel"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/"
            className="hidden lg:block mt-10 font-mono text-[11px] text-ash hover:text-bone underline underline-offset-4"
          >
            ← Back to site
          </Link>
        </aside>
        <main className="flex-1 px-5 sm:px-10 py-10 max-w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </AdminGate>
  );
}
