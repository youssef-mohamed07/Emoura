export type Lang = "ar" | "en";

export type LocalizedText = { ar: string; en: string };

export type CategoryKey =
  | "nail-care"
  | "lip-care"
  | "lash-care"
  | "body-care"
  | "offers";

export interface Product {
  id: number;
  name: LocalizedText;
  price: number;
  oldPrice: number;
  discount: number;
  category: CategoryKey;
  img: string;
  images?: string[];
  rating: number;
  /** Optional product-specific description. Falls back to the generic i18n copy. */
  description?: LocalizedText;
}

export interface Category {
  key: CategoryKey;
  label: LocalizedText;
  img: string;
}

export interface CartItem extends Product {
  qty: number;
}

export type PaymentMethod = "cod" | "instapay" | "vodafone";

export interface CheckoutForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  governorate: string;
  city: string;
  address: string;
  notes: string;
  payment: PaymentMethod;
}

export interface Order extends CheckoutForm {
  number: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  /** Shared event id between Pixel (browser) and CAPI (server) for Purchase dedup. */
  eventId?: string;
}
