import { Product } from "./types";
import { seedProducts } from "./seedProducts";
import { supabase, supabaseConfigured } from "./supabaseClient";

/**
 * ─────────────────────────────────────────────────────────────────
 *  REAL, SHARED PRODUCT DATA — backed by Supabase
 * ─────────────────────────────────────────────────────────────────
 *  Reads and writes the `products` table in your Supabase project,
 *  so changes made in /admin show up for every visitor, on every
 *  device — not just your own browser.
 *
 *  Requires the `products` table to exist (see README.md → section 9
 *  for the exact SQL to run once in the Supabase SQL Editor).
 *
 *  If Supabase isn't connected yet, this falls back to an in-memory
 *  copy of the seed catalog so the site still runs — but changes
 *  won't persist or be shared until Supabase is connected.
 * ─────────────────────────────────────────────────────────────────
 */

let memoryFallback: Product[] | null = null;
let lastError: string | null = null;

export function getLastError(): string | null {
  return lastError;
}

interface ProductRow {
  slug: string;
  name: string;
  price: number;
  category: string;
  colors: string[];
  sizes: string[];
  images: string[];
  description: string | null;
  details: string[] | null;
  materials: string | null;
  fit: string | null;
  is_new_drop: boolean | null;
  is_drop001: boolean | null;
  inventory: number | null;
}

function rowToProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    price: row.price,
    category: row.category as Product["category"],
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    images: row.images ?? [],
    description: row.description ?? "",
    details: row.details ?? [],
    materials: row.materials ?? "",
    fit: row.fit ?? "",
    isNewDrop: row.is_new_drop ?? false,
    isDrop001: row.is_drop001 ?? false,
    inventory: row.inventory ?? 0,
  };
}

function productToRow(product: Product): ProductRow {
  return {
    slug: product.slug,
    name: product.name,
    price: product.price,
    category: product.category,
    colors: product.colors,
    sizes: product.sizes,
    images: product.images,
    description: product.description,
    details: product.details,
    materials: product.materials,
    fit: product.fit,
    is_new_drop: product.isNewDrop ?? false,
    is_drop001: product.isDrop001 ?? false,
    inventory: product.inventory,
  };
}

async function seedIfEmpty() {
  if (!supabase) return;
  const { count, error: countError } = await supabase
    .from("skzm_products")
    .select("*", { count: "exact", head: true });

  if (countError) {
    lastError = `Reading products table failed: ${countError.message}`;
    return;
  }

  if (!count) {
    const { error: insertError } = await supabase
      .from("skzm_products")
      .insert(seedProducts.map(productToRow));
    if (insertError) {
      lastError = `Seeding starter products failed: ${insertError.message}`;
    } else {
      lastError = null;
    }
  }
}

let seeded = false;

async function readAll(): Promise<Product[]> {
  if (!supabaseConfigured || !supabase) {
    if (!memoryFallback) memoryFallback = [...seedProducts];
    return memoryFallback;
  }

  if (!seeded) {
    await seedIfEmpty();
    seeded = true;
  }

  const { data, error } = await supabase.from("skzm_products").select("*");
  if (error) {
    lastError = `Loading products failed: ${error.message}`;
    console.error("Supabase read error:", error);
    return [];
  }
  if (!data) return [];
  lastError = null;
  return data.map(rowToProduct);
}

export async function getProducts(): Promise<Product[]> {
  return readAll();
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await readAll();
  return products.find((p) => p.slug === slug);
}

export async function getNewDrop(): Promise<Product[]> {
  const products = await readAll();
  return products.filter((p) => p.isNewDrop);
}

export async function getDrop001(): Promise<Product[]> {
  const products = await readAll();
  return products.filter((p) => p.isDrop001);
}

export async function upsertProduct(product: Product): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    const products = memoryFallback ?? [...seedProducts];
    const index = products.findIndex((p) => p.slug === product.slug);
    if (index >= 0) products[index] = product;
    else products.push(product);
    memoryFallback = products;
    return;
  }
  const { error } = await supabase.from("skzm_products").upsert(productToRow(product));
  if (error) {
    lastError = `Saving product failed: ${error.message}`;
    throw new Error(error.message);
  }
  lastError = null;
}

export async function deleteProductBySlug(slug: string): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    memoryFallback = (memoryFallback ?? []).filter((p) => p.slug !== slug);
    return;
  }
  const { error } = await supabase.from("skzm_products").delete().eq("slug", slug);
  if (error) {
    lastError = `Deleting product failed: ${error.message}`;
    throw new Error(error.message);
  }
  lastError = null;
}

export function isDatabaseConnected(): boolean {
  return supabaseConfigured;
}
