import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import type { CartItem, CodOrderForm, ConfirmedOrder } from '../types/store';
import {
  buildCartWhatsAppText,
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  calculateCartTotals,
  createOrderNumber,
  formatPkr,
  validateCodOrderForm,
  type CodValidationErrors,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  initialView?: 'cart' | 'checkout';
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

const EMPTY_FORM: CodOrderForm = {
  fullName: '',
  phone: '',
  city: '',
  address: '',
  notes: '',
};

export function CartDrawer({
  open,
  initialView = 'cart',
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [view, setView] = useState<'cart' | 'checkout' | 'confirmed'>(initialView);
  const [form, setForm] = useState<CodOrderForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<CodValidationErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (open) {
      setView(items.length === 0 && confirmedOrder ? 'confirmed' : initialView);
    }
  }, [open, initialView, items.length, confirmedOrder]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const totals = calculateCartTotals(items);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCodOrderForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const order: ConfirmedOrder = {
      orderNumber: createOrderNumber(),
      createdAt: new Date().toISOString(),
      customer: { ...form },
      items: [...items],
      subtotalPkr: totals.subtotalPkr,
      savingsPkr: totals.savingsPkr,
      deliveryNote: STORE_CONFIG.deliveryShortNote,
    };

    setErrors({});
    setConfirmedOrder(order);
    setForm(EMPTY_FORM);
    setView('confirmed');
    onOrderConfirmed(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-[#252525]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F7F5EF] border-l border-[#252525]/15 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#252525]/10 bg-white">
          <div className="flex items-center gap-2">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('cart')}
                aria-label="Back to cart"
                className="p-1.5 -ml-1.5 rounded-md text-[#252525] hover:bg-[#EFECE3]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2
              id="cart-drawer-heading"
              className="font-display text-lg font-bold text-[#0B3D26]"
            >
              {view === 'cart' && `Shopping Cart (${totals.totalItems})`}
              {view === 'checkout' && 'Cash on Delivery Checkout'}
              {view === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="p-2 rounded-md text-[#252525]/70 hover:text-[#252525] hover:bg-[#EFECE3]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {view === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-white border border-[#0B3D26]/20 p-5 text-center">
                <CheckCircle2
                  className="w-10 h-10 text-[#0B3D26] mx-auto mb-2"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-[#8A6A38]">
                  Cash on Delivery Request Received
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#252525]">
                  Order {confirmedOrder.orderNumber}
                </h3>
                <p className="mt-2 text-xs text-[#252525]/75 leading-relaxed">
                  Thank you, <strong>{confirmedOrder.customer.fullName}</strong>. Our team will confirm delivery charges and dispatch timings via{' '}
                  <strong>{confirmedOrder.customer.phone}</strong>.
                </p>
              </div>

              <div className="rounded-xl bg-white border border-[#252525]/10 p-4 space-y-2.5 text-xs">
                <p className="font-bold text-[#252525]">Order Summary</p>
                {confirmedOrder.items.map((item) => (
                  <div key={item.key} className="flex justify-between gap-2 text-[#252525]/80">
                    <span>
                      {item.name} ({item.variantLabel}) × {item.quantity}
                    </span>
                    <span className="font-semibold tabular-nums whitespace-nowrap">
                      {formatPkr(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#252525]/10 flex justify-between font-bold text-[#0B3D26] text-sm">
                  <span>Items Subtotal</span>
                  <span className="tabular-nums">{formatPkr(confirmedOrder.subtotalPkr)}</span>
                </div>
                <p className="text-[11px] text-[#252525]/65">
                  Delivery Address: {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  STORE_CONFIG.whatsappDialDigits,
                  buildWhatsAppOrderText(confirmedOrder)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Order Summary on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  setView('cart');
                  onClose();
                }}
                className="w-full px-5 py-2.5 rounded-md border border-[#252525]/20 text-xs font-semibold text-[#252525] hover:bg-white transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#0B3D26]/40 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-[#252525]">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-[#252525]/70 max-w-xs">
                Browse our collections and add items to order via Cash on Delivery or WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : view === 'cart' ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-[#EFECE3] border border-[#252525]/10 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#252525]/85">
                <Truck className="w-4 h-4 text-[#0B3D26] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Estimated Delivery: {STORE_CONFIG.estimatedDeliveryWindow}</strong> across Pakistan
                </span>
              </div>

              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-xl bg-white border border-[#252525]/10 p-3.5"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE3] shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-[#252525] line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="p-1 text-[#252525]/50 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#252525]/65 mt-0.5">{item.variantLabel}</p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded border border-[#252525]/15 bg-[#F7F5EF]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-[#252525]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-[#252525]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-display text-sm font-bold text-[#0B3D26] tabular-nums">
                        {formatPkr(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="rounded-lg bg-[#EFECE3] p-3.5 text-xs text-[#252525]/85">
                {STORE_CONFIG.deliverySummary}
              </div>

              <div>
                <label htmlFor="cod-name" className="block text-xs font-semibold text-[#252525] mb-1">
                  Full Name *
                </label>
                <input
                  id="cod-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Bilal Ahmed"
                  className="w-full rounded-md bg-white border border-[#252525]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0B3D26]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-phone" className="block text-xs font-semibold text-[#252525] mb-1">
                  Mobile Number (WhatsApp / Call) *
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 0300-1234567"
                  className="w-full rounded-md bg-white border border-[#252525]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0B3D26]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-city" className="block text-xs font-semibold text-[#252525] mb-1">
                  City *
                </label>
                <input
                  id="cod-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. Islamabad, Lahore, Karachi, Skardu"
                  className="w-full rounded-md bg-white border border-[#252525]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0B3D26]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-semibold text-[#252525] mb-1">
                  Complete Delivery Address *
                </label>
                <textarea
                  id="cod-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House/Flat No., Street, Sector/Block, Landmark"
                  className="w-full rounded-md bg-white border border-[#252525]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0B3D26]"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-notes" className="block text-xs font-semibold text-[#252525] mb-1">
                  Delivery Note (Optional)
                </label>
                <input
                  id="cod-notes"
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Call before arriving / preferred time"
                  className="w-full rounded-md bg-white border border-[#252525]/20 px-3 py-2 text-sm focus:outline-none focus:border-[#0B3D26]"
                />
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && view !== 'confirmed' && (
          <div className="border-t border-[#252525]/10 bg-white p-6 space-y-3">
            {totals.savingsPkr > 0 && (
              <div className="flex justify-between text-xs font-semibold text-[#8A6A38]">
                <span>Launch Discount Applied</span>
                <span className="tabular-nums">-{formatPkr(totals.savingsPkr)}</span>
              </div>
            )}
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-medium text-[#252525]">Items Subtotal</span>
              <span className="font-display text-xl font-bold text-[#0B3D26] tabular-nums">
                {formatPkr(totals.subtotalPkr)}
              </span>
            </div>
            <p className="text-[11px] text-[#252525]/65">
              Cash on Delivery · Est. {STORE_CONFIG.estimatedDeliveryWindow} (courier charge confirmed before dispatch)
            </p>

            {view === 'cart' ? (
              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    STORE_CONFIG.whatsappDialDigits,
                    buildCartWhatsAppText(items, totals.subtotalPkr, STORE_CONFIG.deliveryShortNote)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-md bg-[#C5A46D] text-[#252525] text-sm font-bold hover:bg-[#b5935a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Order Cart on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="w-full py-3 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors"
                >
                  Proceed to COD Checkout
                </button>
              </div>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="w-full py-3 rounded-md bg-[#C5A46D] text-[#252525] text-sm font-bold hover:bg-[#b5935a] transition-colors"
              >
                Place Cash on Delivery Order
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
