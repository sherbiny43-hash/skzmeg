export type Category = "TEES" | "HOODIES" | "CAPS" | "SHORTS" | "ACCESSORIES";

export interface Product {
  slug: string;
  name: string;
  price: number;
  category: Category;
  colors: string[];
  sizes: string[];
  images: string[]; // first = primary, second = hover/alternate
  description: string;
  details: string[];
  materials: string;
  fit: string;
  isNewDrop?: boolean;
  isDrop001?: boolean;
  inventory: number; // total units left — drives "limited" messaging
}

export interface CartLine {
  slug: string;
  size: string;
  color: string;
  quantity: number;
}
