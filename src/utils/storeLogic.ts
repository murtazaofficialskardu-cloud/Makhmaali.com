import type {
  CartItem,
  CategoryId,
  CodOrderForm,
  ConfirmedOrder,
  Product,
  SortOption,
} from '../types/store';

export function formatPkr(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  return `Rs. ${safeAmount.toLocaleString('en-US')}`;
}

export function calculateDiscountPercent(
  price: number,
  compareAtPrice?: number
): number | null {
  if (!compareAtPrice || compareAtPrice <= price || compareAtPrice <= 0) {
    return null;
  }
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function calculateSavingsAmount(
  price: number,
  compareAtPrice?: number
): number {
  if (!compareAtPrice || compareAtPrice <= price) {
    return 0;
  }
  return Math.round(compareAtPrice - price);
}

export function filterProductsByCategoryAndQuery(
  products: Product[],
  category: CategoryId,
  query: string
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter((product) => {
    const categoryMatches = category === 'all' || product.categoryId === category;
    if (!categoryMatches) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      product.name,
      product.tagline,
      product.categoryLabel,
      product.shortDescription,
      ...(product.highlights || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  if (sortBy === 'featured') {
    return [...products];
  }
  return [...products].sort((a, b) => {
    const varA = a.variants[0];
    const varB = b.variants[0];
    if (sortBy === 'price-asc') {
      return varA.price - varB.price;
    }
    const discA = calculateDiscountPercent(varA.price, varA.compareAtPrice) ?? 0;
    const discB = calculateDiscountPercent(varB.price, varB.compareAtPrice) ?? 0;
    return discB - discA;
  });
}

export function buildCartItemKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

export function addCartItem(
  items: CartItem[],
  incoming: Omit<CartItem, 'key' | 'quantity'>,
  quantityToAdd = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantityToAdd));
  const key = buildCartItemKey(incoming.productId, incoming.variantId);
  const existing = items.find((item) => item.key === key);
  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }
  return [...items, { ...incoming, key, quantity: safeQty }];
}

export function updateCartItemQuantity(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateCartTotals(items: CartItem[]): {
  totalItems: number;
  subtotalPkr: number;
  savingsPkr: number;
} {
  let totalItems = 0;
  let subtotalPkr = 0;
  let savingsPkr = 0;

  for (const item of items) {
    totalItems += item.quantity;
    subtotalPkr += item.unitPrice * item.quantity;
    if (item.compareAtPrice && item.compareAtPrice > item.unitPrice) {
      savingsPkr += (item.compareAtPrice - item.unitPrice) * item.quantity;
    }
  }

  return { totalItems, subtotalPkr, savingsPkr };
}

export interface CodValidationErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  address?: string;
}

export function validateCodOrderForm(form: CodOrderForm): {
  valid: boolean;
  errors: CodValidationErrors;
} {
  const errors: CodValidationErrors = {};
  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = form.phone.replace(/[^0-9]/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid Pakistani mobile number (e.g. 0300-1234567).';
  }

  if (form.city.trim().length < 2) {
    errors.city = 'Please enter your delivery city.';
  }

  if (form.address.trim().length < 10) {
    errors.address = 'Please provide your complete house, street, and area address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createOrderNumber(seedMs: number = Date.now()): string {
  const suffix = String(seedMs).slice(-5);
  return `MK-${suffix}`;
}

export function buildCartWhatsAppText(
  items: CartItem[],
  subtotalPkr: number,
  deliveryNote: string
): string {
  const lines = [
    'Assalam-o-Alaikum MAKHMAALI STORE!',
    'I would like to order the following items (Cash on Delivery):',
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.variantLabel}) x${item.quantity} = ${formatPkr(
          item.unitPrice * item.quantity
        )}`
    ),
    '',
    `Total Amount: ${formatPkr(subtotalPkr)}`,
    `Delivery: ${deliveryNote}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppOrderText(order: ConfirmedOrder): string {
  const lines = [
    `Assalam-o-Alaikum MAKHMAALI STORE!`,
    `Order Reference: ${order.orderNumber}`,
    `Payment Method: Cash on Delivery (COD)`,
    ``,
    `Items Ordered:`,
    ...order.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.variantLabel}) x${item.quantity} = ${formatPkr(
          item.unitPrice * item.quantity
        )}`
    ),
    ``,
    `Subtotal: ${formatPkr(order.subtotalPkr)}`,
    `Delivery Note: ${order.deliveryNote}`,
    ``,
    `Customer: ${order.customer.fullName}`,
    `Phone: ${order.customer.phone}`,
    `City: ${order.customer.city}`,
    `Address: ${order.customer.address}`,
  ];

  if (order.customer.notes.trim()) {
    lines.push(`Notes: ${order.customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(dialDigits: string, text: string): string {
  return `https://wa.me/${dialDigits}?text=${encodeURIComponent(text)}`;
}
