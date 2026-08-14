import { NextRequest, NextResponse } from "next/server";
import { getProducts, upsertProduct, isDatabaseConnected, getLastError } from "@/lib/store";
import { Product } from "@/lib/types";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json({
      products,
      databaseConnected: isDatabaseConnected(),
      diagnosticError: getLastError(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error loading products.";
    return NextResponse.json({ error: message, products: [] }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const product = (await req.json()) as Product;

    if (!product.slug || !product.name) {
      return NextResponse.json(
        { error: "Product must have a slug and name." },
        { status: 400 }
      );
    }

    await upsertProduct(product);
    return NextResponse.json({ ok: true, databaseConnected: isDatabaseConnected() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error saving product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
