import { Product } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────
 *  SKZM SEED CATALOG
 * ─────────────────────────────────────────────────────────────────
 *  This file is only used ONCE — to fill the real database the
 *  first time your site runs after you connect a database. After
 *  that, the database is the source of truth, and you manage
 *  products through /admin instead of editing this file.
 *
 *  (If you haven't connected a database yet, see README.md —
 *  "Making the admin panel fully live". Until you do, this seed
 *  data is what the site shows.)
 * ─────────────────────────────────────────────────────────────────
 *    sizes       — list of available sizes, e.g. ["S","M","L","XL"]
 *    images      — image file paths. Put real photos in /public/products/
 *                  and reference them here as "/products/your-file.jpg"
 *                  First image = main photo. Second image = hover/alt photo.
 *    description — short product paragraph
 *    details     — bullet points shown on the product page
 *    materials   — fabric / material info
 *    fit         — fit description
 *    isNewDrop   — true = shows in the "NEW DROP" homepage section
 *    isDrop001   — true = shows in the "SKZM / 001" collection section
 *    inventory   — units left. Anything under 15 shows a "low stock" flag.
 * ─────────────────────────────────────────────────────────────────
 *  ⚠ PLACEHOLDER IMAGES: every image below is a generated placeholder
 *  clearly marked "REPLACE WITH PRODUCT PHOTO". Swap the files in
 *  /public/products/ with real photography before launch.
 * ─────────────────────────────────────────────────────────────────
 */

export const seedProducts: Product[] = [
  {
    slug: "signature-tee",
    name: "SKZM SIGNATURE TEE",
    price: 45,
    category: "TEES",
    colors: ["Black", "Bone"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/products/signature-tee.jpg", "/products/underground-tee.jpg"],
    description:
      "The tee that started it. Heavyweight cotton, boxy cut, and a chest mark that reads different in every light. Built for the everyday uniform.",
    details: [
      "Heavyweight 240gsm cotton jersey",
      "Boxy, drop-shoulder fit",
      "Reinforced neck seam",
      "Tonal SKZM chest mark",
    ],
    materials: "100% combed cotton, 240gsm",
    fit: "Boxy fit — true to size. Size down for a tighter silhouette.",
    isNewDrop: true,
    isDrop001: true,
    inventory: 42,
  },
  {
    slug: "flame-hoodie",
    name: "SKZM FLAME HOODIE",
    price: 85,
    category: "HOODIES",
    colors: ["Black", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/flame-hoodie.jpg", "/products/riot-hoodie.jpg"],
    description:
      "Heavy fleece built for cold nights and long walks nobody asked about. Oversized, brushed inside, marked front and back.",
    details: [
      "480gsm brushed fleece",
      "Oversized fit with dropped shoulder",
      "Ribbed cuffs and hem",
      "Front pouch pocket",
    ],
    materials: "80% cotton, 20% polyester fleece, 480gsm",
    fit: "Oversized — order true to size for an intentional drape.",
    isNewDrop: true,
    isDrop001: true,
    inventory: 11,
  },
  {
    slug: "star-cap",
    name: "SKZM STAR CAP",
    price: 35,
    category: "CAPS",
    colors: ["Black", "Washed Black"],
    sizes: ["ONE SIZE"],
    images: ["/products/star-cap.jpg"],
    description:
      "Low-profile six panel with the SKZM star embroidered front and center. Curved brim, adjustable strap, no logo left unfinished.",
    details: [
      "Structured six-panel construction",
      "3D embroidered star mark",
      "Adjustable strap closure",
      "Curved brim",
    ],
    materials: "100% cotton twill",
    fit: "One size, adjustable strap fits most.",
    isNewDrop: true,
    inventory: 27,
  },
  {
    slug: "oversized-tee",
    name: "SKZM OVERSIZED TEE",
    price: 50,
    category: "TEES",
    colors: ["Black", "Bone", "Washed Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/products/oversized-tee.jpg"],
    description:
      "Dropped shoulders, extended hem, garment-dyed for a worn-in feel from day one. Built to layer under the Flame Hoodie.",
    details: [
      "Garment-dyed heavyweight cotton",
      "Extended, boxy hem",
      "Dropped shoulder seam",
    ],
    materials: "100% cotton, 260gsm",
    fit: "Oversized — go one size down for a regular fit.",
    isNewDrop: true,
    isDrop001: true,
    inventory: 33,
  },
  {
    slug: "zip-hoodie",
    name: "SKZM ZIP HOODIE",
    price: 90,
    category: "HOODIES",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/zip-hoodie.jpg"],
    description:
      "Full-zip in heavyweight fleece with a bonded front placket and hardware pulled straight from the SKZM archive.",
    details: [
      "Full-length YKK zip",
      "480gsm brushed fleece",
      "Bonded front placket",
      "Kangaroo hand pockets",
    ],
    materials: "80% cotton, 20% polyester fleece, 480gsm",
    fit: "Relaxed fit — true to size.",
    isNewDrop: true,
    isDrop001: true,
    inventory: 8,
  },
  {
    slug: "cargo-short",
    name: "SKZM CARGO SHORT",
    price: 65,
    category: "SHORTS",
    colors: ["Black", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/cargo-short.jpg"],
    description:
      "Utility cargo cut in heavy twill with SKZM hardware on every pocket. Made to move.",
    details: [
      "Heavy cotton twill",
      "Six-pocket cargo construction",
      "Adjustable waist tabs",
    ],
    materials: "100% cotton twill, 320gsm",
    fit: "Relaxed fit through the hip and thigh.",
    isDrop001: true,
    inventory: 19,
  },
];

