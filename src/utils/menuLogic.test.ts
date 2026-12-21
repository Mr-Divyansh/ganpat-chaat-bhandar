import test from 'node:test';
import assert from 'node:assert/strict';
import type { CartItem, MenuItem } from '../types';
import {
  addItemToCart,
  calculateCartTotals,
  filterMenuItems,
  formatINR,
  getNextGalleryIndex,
  removeItemFromCart,
  updateCartQuantity,
  validateDemoCheckoutForm,
} from './menuLogic';

const sampleItems: MenuItem[] = [
  {
    id: 'aloo-tikki-chole',
    name: 'Aloo Tikki with Chole',
    category: 'Ganpat Special Chaat',
    description: 'Crispy stuffed potato patty with spiced chickpea curry.',
    price: 170,
    isVeg: true,
    imageAlt: 'Aloo Tikki',
    artVariant: 'chaat',
  },
  {
    id: 'golgappe-16',
    name: 'Golgappe (16 pieces)',
    category: 'Golgappe & Chaat',
    description: 'Crisp hollow puris with tangy spiced water.',
    price: 220,
    isVeg: true,
    imageAlt: 'Golgappe',
    artVariant: 'golgappe',
  },
  {
    id: 'plain-dosa',
    name: 'Plain Dosa',
    category: 'South Indian',
    description: 'Crisp golden crepe with sambar and chutney.',
    price: 190,
    isVeg: true,
    imageAlt: 'Plain Dosa',
    artVariant: 'dosa',
  },
];

test('filterMenuItems filters by category and case-insensitive search', () => {
  assert.equal(filterMenuItems(sampleItems, 'All Items', '').length, 3);
  assert.equal(filterMenuItems(sampleItems, 'South Indian', '').length, 1);
  assert.equal(filterMenuItems(sampleItems, 'All Items', 'tikki')[0]?.id, 'aloo-tikki-chole');
  assert.equal(filterMenuItems(sampleItems, 'Golgappe & Chaat', 'dosa').length, 0);
  assert.equal(filterMenuItems(sampleItems, 'All Items', 'chickpea')[0]?.id, 'aloo-tikki-chole');
});

test('addItemToCart adds new items and increments existing quantities', () => {
  let cart: CartItem[] = [];
  cart = addItemToCart(cart, sampleItems[0], 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, sampleItems[0], 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addItemToCart(cart, sampleItems[1], 1);
  assert.equal(cart.length, 2);
});

test('updateCartQuantity updates counts and removes zeroed items', () => {
  let cart = addItemToCart([], sampleItems[0], 2);
  cart = updateCartQuantity(cart, 'aloo-tikki-chole', -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartQuantity(cart, 'aloo-tikki-chole', -1);
  assert.equal(cart.length, 0);
});

test('removeItemFromCart deletes only targeted item', () => {
  let cart = addItemToCart([], sampleItems[0], 1);
  cart = addItemToCart(cart, sampleItems[1], 2);
  cart = removeItemFromCart(cart, 'aloo-tikki-chole');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].item.id, 'golgappe-16');
});

test('calculateCartTotals computes item count and INR subtotal accurately', () => {
  let cart = addItemToCart([], sampleItems[0], 2); // 340
  cart = addItemToCart(cart, sampleItems[2], 1); // 190
  const totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 530);
  assert.equal(totals.estimatedTotal, 530);
});

test('formatINR formats Indian currency properly', () => {
  assert.equal(formatINR(170), '₹170');
  assert.equal(formatINR(1250), '₹1,250');
  assert.equal(formatINR(0), '₹0');
});

test('getNextGalleryIndex wraps around cleanly', () => {
  assert.equal(getNextGalleryIndex(0, 'prev', 6), 5);
  assert.equal(getNextGalleryIndex(5, 'next', 6), 0);
  assert.equal(getNextGalleryIndex(2, 'next', 6), 3);
  assert.equal(getNextGalleryIndex(0, 'next', 0), 0);
});

test('validateDemoCheckoutForm catches empty/invalid fields and accepts valid demo input', () => {
  const invalid = validateDemoCheckoutForm({
    customerName: 'A',
    phone: 'abc',
    orderType: 'Takeaway',
    notes: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.phone);

  const valid = validateDemoCheckoutForm({
    customerName: 'Demo Guest',
    phone: '+91 9876543210',
    orderType: 'Dine-In',
    notes: 'Less spicy',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
