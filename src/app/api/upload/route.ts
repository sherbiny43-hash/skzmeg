import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseConfigured, PRODUCT_IMAGE_BUCKET } from "@/lib/supabaseClient";

export async function POST(req: NextRequest) {
  if (!supabaseConfigured || !supabase) {
    return NextResponse.json(
      {
        error:
          "Image storage isn't connected yet. Make sure your Supabase environment variables are set in Vercel and that a public 'products' storage bucket exists — see README.md.",
      },
      { status: 503 }
    );
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WEBP, or GIF images are allowed." },
      { status: 400 }
    );
  }

  const maxSizeBytes = 8 * 1024 * 1024; // 8MB
  if (file.size > maxSizeBytes) {
    return NextResponse.json(
      { error: "Image is too large. Max size is 8MB." },
      { status: 400 }
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "-");
  const path = `products/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(PRODUCT_IMAGE_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (uploadError) {
    return NextResponse.json(
      {
        error: `Upload failed: ${uploadError.message}. Make sure a public bucket named "${PRODUCT_IMAGE_BUCKET}" exists in Supabase Storage — see README.md.`,
      },
      { status: 500 }
    );
  }

  const { data: publicUrlData } = supabase.storage
    .from(PRODUCT_IMAGE_BUCKET)
    .getPublicUrl(path);

  return NextResponse.json({ url: publicUrlData.publicUrl });
}
