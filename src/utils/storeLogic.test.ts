import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVE_PRODUCTS } from '../data/catalog';
import {
  addCartItem,
  buildCartWhatsAppText,
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  calculateCartTotals,
  calculateDiscountPercent,
  calculateSavingsAmount,
  filterProductsByCategoryAndQuery,
  formatPkr,
  removeCartItem,
  sortProducts,
  updateCartItemQuantity,
  validateCodOrderForm,
} from './storeLogic';

test('formatPkr formats Pakistani Rupee prices cleanly', () => {
  assert.equal(formatPkr(799), 'Rs. 799');
  assert.equal(formatPkr(3499), 'Rs. 3,499');
  assert.equal(formatPkr(599), 'Rs. 599');
});

test('calculateDiscountPercent and calculateSavingsAmount compute markdowns cleanly', () => {
  assert.equal(calculateDiscountPercent(799, 999), 20);
  assert.equal(calculateDiscountPercent(1599, 1999), 20);
  assert.equal(calculateDiscountPercent(3499, 4299), 19);
  assert.equal(calculateDiscountPercent(599, 799), 25);
  assert.equal(calculateDiscountPercent(3499), null);
  assert.equal(calculateDiscountPercent(999, 799), null);
  assert.equal(calculateSavingsAmount(799, 999), 200);
  assert.equal(calculateSavingsAmount(1599, 1999), 400);
});

test('filterProductsByCategoryAndQuery and sortProducts work across categories and sort modes', () => {
  assert.equal(filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, 'all', '').length, 3);
  assert.equal(
    filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, 'organic-wellness', '').length,
    2
  );
  assert.equal(
    filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, 'winter-collection', '').length,
    1
  );
  assert.equal(
    filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, 'all', 'shilajit').length,
    1
  );
  assert.equal(
    filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, 'winter-collection', 'thyme').length,
    0
  );

  const byPriceAsc = sortProducts(ACTIVE_PRODUCTS, 'price-asc');
  assert.equal(byPriceAsc[0].id, 'mens-winter-beanie-mask');
  assert.equal(byPriceAsc[2].id, 'himalayan-shilajit-30g');

  const byDiscountDesc = sortProducts(ACTIVE_PRODUCTS, 'discount-desc');
  assert.equal(byDiscountDesc[0].id, 'mens-winter-beanie-mask');
});

test('cart state transitions add, merge, increment, decrement, remove, and compute savings', () => {
  let cart = addCartItem([], {
    productId: 'tumuro-wild-thyme',
    variantId: 'tumuro-100g',
    name: 'TUMURO (Wild Thyme)',
    variantLabel: '100g Pouch',
    unitPrice: 799,
    compareAtPrice: 999,
    image: '/assets/aistudio/product_tumuro_c65da430.jpeg',
  });

  cart = addCartItem(cart, {
    productId: 'tumuro-wild-thyme',
    variantId: 'tumuro-250g',
    name: 'TUMURO (Wild Thyme)',
    variantLabel: '250g Pouch',
    unitPrice: 1599,
    compareAtPrice: 1999,
    image: '/assets/aistudio/product_tumuro_c65da430.jpeg',
  });

  cart = updateCartItemQuantity(cart, 'tumuro-wild-thyme::tumuro-100g', 1);

  const totals = calculateCartTotals(cart);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.subtotalPkr, 799 * 2 + 1599);
  assert.equal(totals.savingsPkr, 200 * 2 + 400);

  const waCartText = buildCartWhatsAppText(
    cart,
    totals.subtotalPkr,
    'Cash on Delivery · Est. 2–4 Working Days'
  );
  assert.match(waCartText, /100g Pouch/);
  assert.match(waCartText, /250g Pouch/);
  assert.match(waCartText, /Rs\. 3,197/);

  cart = removeCartItem(cart, 'tumuro-wild-thyme::tumuro-100g');
  assert.equal(cart.length, 1);
});

test('validateCodOrderForm rejects missing fields and accepts complete Pakistani COD details', () => {
  const invalid = validateCodOrderForm({
    fullName: 'A',
    phone: '123',
    city: '',
    address: 'Street 1',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.address);

  const valid = validateCodOrderForm({
    fullName: 'Bilal Ahmed',
    phone: '0336-9806433',
    city: 'Islamabad',
    address: 'House 14, Street 7, Sector F-10/3',
    notes: 'Call before delivery',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppOrderText and buildWhatsAppUrl compose valid encoded WhatsApp order payload', () => {
  const text = buildWhatsAppOrderText({
    orderNumber: 'MK-10425',
    createdAt: '2026-12-10T12:00:00Z',
    customer: {
      fullName: 'Bilal Ahmed',
      phone: '03369806433',
      city: 'Lahore',
      address: 'House 22, Block C, Gulberg III',
      notes: '',
    },
    items: [
      {
        key: 'mens-winter-beanie-mask::beanie-mask-black',
        productId: 'mens-winter-beanie-mask',
        variantId: 'beanie-mask-black',
        name: 'Men’s Winter Knitted Beanie Cap with Face Mask & Neck Warmer',
        variantLabel: 'Black & Grey · Free Size',
        unitPrice: 599,
        image: '/assets/aistudio/123123PM_970742a8.jpeg',
        quantity: 2,
      },
    ],
    subtotalPkr: 1198,
    savingsPkr: 0,
    deliveryNote: 'Cash on Delivery · Est. 2–4 Working Days',
  });

  assert.match(text, /MK-10425/);
  assert.match(text, /Rs\. 1,198/);
  const url = buildWhatsAppUrl('923369806433', text);
  assert.ok(url.startsWith('https://wa.me/923369806433?text='));
});
