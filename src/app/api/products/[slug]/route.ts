import { NextRequest, NextResponse } from "next/server";
import { upsertProduct, deleteProductBySlug, isDatabaseConnected } from "@/lib/store";
import { Product } from "@/lib/types";

export async function PUT(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const product = (await req.json()) as Product;
    product.slug = params.slug;
    await upsertProduct(product);
    return NextResponse.json({ ok: true, databaseConnected: isDatabaseConnected() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error saving product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await deleteProductBySlug(params.slug);
    return NextResponse.json({ ok: true, databaseConnected: isDatabaseConnected() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error deleting product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
