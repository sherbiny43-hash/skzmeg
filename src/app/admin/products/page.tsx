"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Product, Category } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import Modal from "@/components/Modal";
import Button from "@/components/Button";

const categories: Category[] = ["TEES", "HOODIES", "CAPS", "SHORTS", "ACCESSORIES"];

const emptyProduct: Product = {
  slug: "",
  name: "",
  price: 0,
  category: "TEES",
  colors: ["Black"],
  sizes: ["S", "M", "L", "XL"],
  images: ["/products/signature-tee.jpg"],
  description: "",
  details: [],
  materials: "",
  fit: "",
  isNewDrop: true,
  inventory: 0,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [databaseConnected, setDatabaseConnected] = useState(true);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refresh = async () => {
    setLoading(true);
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products ?? []);
    setDatabaseConnected(data.databaseConnected ?? false);
    setDiagnosticError(data.diagnosticError ?? data.error ?? null);
    setLoading(false);
  };

  useEffect(() => {
    refresh();
  }, []);

  const openNew = () => {
    setEditing({ ...emptyProduct });
    setIsNew(true);
    setUploadError(null);
    setSaveError(null);
  };

  const openEdit = (p: Product) => {
    setEditing({ ...p });
    setIsNew(false);
    setUploadError(null);
    setSaveError(null);
  };

  const handleImageUpload = async (files: FileList) => {
    if (!editing || files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (!res.ok) {
          setUploadError(data.error ?? "Upload failed.");
          return;
        }
        uploadedUrls.push(data.url);
      }
      setEditing((prev) => {
        if (!prev) return prev;
        // Drop the default placeholder image once real photos are added
        const existing = prev.images.filter((img) => !img.includes("signature-tee.jpg"));
        return { ...prev, images: [...existing, ...uploadedUrls] };
      });
    } catch {
      setUploadError("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    if (!editing) return;
    const next = editing.images.filter((_, i) => i !== index);
    setEditing({ ...editing, images: next.length > 0 ? next : ["/products/signature-tee.jpg"] });
  };

  const handleSave = async () => {
    if (!editing) return;
    const product = { ...editing };
    if (!product.slug) {
      product.slug = product.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }
    setSaving(true);
    setSaveError(null);
    try {
      const res = isNew
        ? await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
          })
        : await fetch(`/api/products/${product.slug}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
          });

      if (!res.ok) {
        let message = `Save failed (status ${res.status}).`;
        try {
          const data = await res.json();
          if (data?.error) message = data.error;
        } catch {
          // response wasn't JSON — keep the generic message
        }
        setSaveError(message);
        return;
      }

      setEditing(null);
      await refresh();
    } catch {
      setSaveError("Save failed. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!window.confirm("Delete this product for everyone? This can't be undone.")) return;
    try {
      const res = await fetch(`/api/products/${slug}`, { method: "DELETE" });
      if (!res.ok) {
        let message = `Delete failed (status ${res.status}).`;
        try {
          const data = await res.json();
          if (data?.error) message = data.error;
        } catch {
          // ignore
        }
        window.alert(message);
        return;
      }
      await refresh();
    } catch {
      window.alert("Delete failed. Check your connection and try again.");
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl text-bone uppercase tracking-tight mb-2">
            Products
          </h1>
          <p className="text-ash text-sm">{products.length} pieces in catalog</p>
        </div>
        <Button variant="primary" onClick={openNew}>
          + Add Product
        </Button>
      </div>

      {diagnosticError && (
        <div className="border border-blood/40 bg-blood/5 px-5 py-4 mb-4">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
            Database error
          </p>
          <p className="text-sm text-bone leading-relaxed font-mono">
            {diagnosticError}
          </p>
        </div>
      )}

      {!databaseConnected && (
        <div className="border border-blood/40 bg-blood/5 px-5 py-4 mb-8">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blood mb-2">
            Database not connected
          </p>
          <p className="text-sm text-ash leading-relaxed">
            Product changes right now are only stored temporarily on the
            server and can reset. Connect Supabase (see README.md) so
            changes are permanent and visible to every visitor.
          </p>
        </div>
      )}

      {loading ? (
        <p className="font-mono text-sm text-ash uppercase tracking-widest2 py-16 text-center">
          Loading…
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-line font-mono text-[11px] uppercase tracking-widest2 text-ash">
                <th className="py-3 pr-4">Image</th>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Price</th>
                <th className="py-3 pr-4">Inventory</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug} className="border-b border-line/50">
                  <td className="py-3 pr-4">
                    <div className="relative w-12 h-14 bg-panel overflow-hidden">
                      <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm text-bone">{p.name}</td>
                  <td className="py-3 pr-4 text-xs font-mono text-ash">{p.category}</td>
                  <td className="py-3 pr-4 text-sm font-mono text-bone">{formatPrice(p.price)}</td>
                  <td className="py-3 pr-4 text-sm font-mono text-bone">{p.inventory}</td>
                  <td className="py-3 pr-4">
                    {p.inventory < 15 ? (
                      <span className="text-[10px] font-mono uppercase tracking-widest2 text-blood">
                        Low Stock
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono uppercase tracking-widest2 text-ash">
                        In Stock
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => openEdit(p)}
                      className="font-mono text-[11px] uppercase tracking-widest2 text-ash hover:text-bone underline underline-offset-4 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.slug)}
                      className="font-mono text-[11px] uppercase tracking-widest2 text-ash hover:text-blood underline underline-offset-4"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        title={isNew ? "Add Product" : "Edit Product"}
      >
        {editing && (
          <div className="flex flex-col gap-4">
            <Field label="Product Photos">
              <div className="flex flex-wrap gap-3 mb-3">
                {editing.images
                  .filter((img) => !img.includes("signature-tee.jpg"))
                  .map((img, i) => (
                    <div
                      key={img + i}
                      className="relative w-20 h-24 bg-void shrink-0 overflow-hidden border border-line group"
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        aria-label="Remove image"
                        className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center bg-void/80 text-bone text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                      {i === 0 && (
                        <span className="absolute bottom-0 inset-x-0 bg-bone text-void text-[9px] font-mono uppercase tracking-widest2 text-center py-0.5">
                          Main
                        </span>
                      )}
                    </div>
                  ))}
                {editing.images.filter((img) => !img.includes("signature-tee.jpg")).length === 0 && (
                  <div className="w-20 h-24 bg-void border border-dashed border-line flex items-center justify-center text-ash text-[10px] text-center px-1">
                    No photos yet
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleImageUpload(e.target.files);
                  }
                  e.target.value = "";
                }}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? "Uploading…" : "Add Photos"}
              </Button>
              {uploadError && (
                <p className="text-blood text-xs mt-2 leading-relaxed">{uploadError}</p>
              )}
              <p className="text-ash text-[11px] mt-2">
                JPG, PNG, WEBP or GIF. Max 8MB each. Select multiple files at once to add several
                photos. First photo is the main image shown in the shop grid; hover on desktop
                shows the second photo.
              </p>
            </Field>

            <Field label="Name">
              <input
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="admin-input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price (EGP)">
                <input
                  type="number"
                  value={editing.price}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                  className="admin-input"
                />
              </Field>
              <Field label="Inventory">
                <input
                  type="number"
                  value={editing.inventory}
                  onChange={(e) => setEditing({ ...editing, inventory: Number(e.target.value) })}
                  className="admin-input"
                />
              </Field>
            </div>
            <Field label="Category">
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value as Category })}
                className="admin-input"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-panel">
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Colors (comma separated)">
              <input
                value={editing.colors.join(", ")}
                onChange={(e) =>
                  setEditing({ ...editing, colors: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
                }
                className="admin-input"
              />
            </Field>
            <Field label="Sizes (comma separated)">
              <input
                value={editing.sizes.join(", ")}
                onChange={(e) =>
                  setEditing({ ...editing, sizes: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
                }
                className="admin-input"
              />
            </Field>
            <Field label="Description">
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="admin-input resize-none"
              />
            </Field>

            <Field label="Homepage Visibility">
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm text-bone cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editing.isNewDrop}
                    onChange={(e) => setEditing({ ...editing, isNewDrop: e.target.checked })}
                    className="w-4 h-4 accent-blood"
                  />
                  Show in &ldquo;The New Drop&rdquo; section
                </label>
                <label className="flex items-center gap-2 text-sm text-bone cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editing.isDrop001}
                    onChange={(e) => setEditing({ ...editing, isDrop001: e.target.checked })}
                    className="w-4 h-4 accent-blood"
                  />
                  Show in &ldquo;SKZM / 001&rdquo; collection
                </label>
              </div>
              <p className="text-ash text-[11px] mt-2">
                Every product always shows on the Shop page regardless of these — they only
                control which homepage sections it appears in.
              </p>
            </Field>

            <div className="flex gap-3 mt-2">
              <Button variant="primary" onClick={handleSave} className="flex-1" disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </Button>
              <Button variant="secondary" onClick={() => setEditing(null)} className="flex-1">
                Cancel
              </Button>
            </div>
            {saveError && (
              <p className="text-blood text-xs leading-relaxed border border-blood/40 bg-blood/5 px-3 py-2">
                {saveError}
              </p>
            )}
          </div>
        )}
      </Modal>

      <style jsx global>{`
        .admin-input {
          background: transparent;
          border: 1px solid #242424;
          padding: 0.65rem 1rem;
          font-size: 0.875rem;
          color: #f2f0ea;
          width: 100%;
        }
        .admin-input:focus {
          outline: none;
          box-shadow: 0 0 0 1px #ff2e4d;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[11px] uppercase tracking-widest2 text-ash">
        {label}
      </label>
      {children}
    </div>
  );
}
