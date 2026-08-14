export interface OrderItem {
  slug: string;
  name: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  status: "pending" | "paid" | "fulfilled" | "cancelled";
}
