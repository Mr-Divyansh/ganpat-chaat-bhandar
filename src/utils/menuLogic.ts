import type {
  CartItem,
  CartTotals,
  DemoCheckoutForm,
  DemoCheckoutValidation,
  MenuCategory,
  MenuItem,
} from '../types';

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory,
  searchQuery: string,
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All Items' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function addItemToCart(
  cart: CartItem[],
  item: MenuItem,
  quantity: number = 1,
): CartItem[] {
  const safeQuantity = Math.max(1, Math.floor(quantity));
  const existingIndex = cart.findIndex((entry) => entry.item.id === item.id);

  if (existingIndex === -1) {
    return [...cart, { item, quantity: safeQuantity }];
  }

  return cart.map((entry, idx) =>
    idx === existingIndex
      ? { ...entry, quantity: entry.quantity + safeQuantity }
      : entry,
  );
}

export function updateCartQuantity(
  cart: CartItem[],
  itemId: string,
  delta: number,
): CartItem[] {
  return cart
    .map((entry) =>
      entry.item.id === itemId
        ? { ...entry, quantity: entry.quantity + delta }
        : entry,
    )
    .filter((entry) => entry.quantity > 0);
}

export function removeItemFromCart(cart: CartItem[], itemId: string): CartItem[] {
  return cart.filter((entry) => entry.item.id !== itemId);
}

export function calculateCartTotals(cart: CartItem[]): CartTotals {
  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const packagingNote = 0; // Kept at ₹0 in demo summary; editable when outlet confirms charges
  const estimatedTotal = subtotal + packagingNote;

  return {
    itemCount,
    subtotal,
    packagingNote,
    estimatedTotal,
  };
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getNextGalleryIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalItems: number,
): number {
  if (totalItems <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % totalItems;
  }
  return (currentIndex - 1 + totalItems) % totalItems;
}

export function validateDemoCheckoutForm(
  form: DemoCheckoutForm,
): DemoCheckoutValidation {
  const errors: Partial<Record<keyof DemoCheckoutForm, string>> = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter a name (at least 2 characters) for the demo summary.';
  }

  const cleanedPhone = form.phone.replace(/[\s\-()]/g, '');
  if (!cleanedPhone) {
    errors.phone = 'Please enter a sample contact number (demo only, not stored or sent).';
  } else if (!/^\+?\d{8,14}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid 8 to 14 digit number format.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
