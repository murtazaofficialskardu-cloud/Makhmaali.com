import { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import type { Product } from '../types/store';
import {
  buildWhatsAppUrl,
  calculateDiscountPercent,
  calculateSavingsAmount,
  formatPkr,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    variantId: string,
    quantity: number,
    openCheckout?: boolean
  ) => void;
  onToggleWishlist: (productId: string) => void;
}

type ModalTab = 'overview' | 'usage' | 'specs';

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setActiveTab('overview');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const discountPct = calculateDiscountPercent(
    activeVariant.price,
    activeVariant.compareAtPrice
  );
  const savingsAmt = calculateSavingsAmount(
    activeVariant.price,
    activeVariant.compareAtPrice
  );

  const whatsappDirectUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappDialDigits,
    `Assalam-o-Alaikum MAKHMAALI STORE! I want to order ${quantity} × ${product.name} (${activeVariant.label}) at ${formatPkr(
      activeVariant.price * quantity
    )}.`
  );

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'usage', label: 'How to Use' },
    { id: 'specs', label: 'Specs & Delivery' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#252525]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#F7F5EF] border border-[#252525]/15 shadow-2xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${product.name} details`}
          className="sticky top-0 float-right z-20 p-2 rounded-md bg-white border border-[#252525]/10 text-[#252525]/80 hover:text-[#0B3D26] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3 lg:sticky lg:top-2">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFECE3] border border-[#252525]/10">
              <ResilientImage
                src={product.images[selectedImageIdx] ?? product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                fallbackLabel={product.name}
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3">
                {product.images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIdx === idx
                        ? 'border-[#0B3D26]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={imgSrc}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#252525]/70">
                <span className="font-semibold text-[#0B3D26]">{product.categoryLabel}</span>
                {product.verifiedLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#8A6A38]">{product.verifiedLabel}</span>
                  </>
                )}
              </div>

              <h2
                id="pdp-modal-title"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#252525] leading-tight"
              >
                {product.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#0B3D26]">{product.tagline}</p>
            </div>

            <div className="flex items-baseline gap-3 pb-4 border-b border-[#252525]/10 flex-wrap">
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#0B3D26] tabular-nums">
                {formatPkr(activeVariant.price)}
              </span>
              {activeVariant.compareAtPrice && (
                <span className="text-base text-[#252525]/45 line-through tabular-nums">
                  {formatPkr(activeVariant.compareAtPrice)}
                </span>
              )}
              {discountPct !== null && (
                <span className="px-2 py-0.5 rounded bg-[#0B3D26] text-[#F7F5EF] text-xs font-semibold tabular-nums">
                  Save {formatPkr(savingsAmt)} (-{discountPct}%)
                </span>
              )}
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#252525] mb-2">
                Select Pack / Option
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-4 py-2 rounded-md text-xs font-semibold border transition-colors ${
                        selected
                          ? 'bg-[#0B3D26] text-[#F7F5EF] border-[#0B3D26]'
                          : 'bg-white text-[#252525] border-[#252525]/20 hover:border-[#0B3D26]'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                <div className="inline-flex items-center rounded-md border border-[#252525]/20 bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-[#252525] hover:text-[#0B3D26]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 text-[#252525] hover:text-[#0B3D26]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant.id, quantity, false);
                    onClose();
                  }}
                  className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors whitespace-nowrap"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant.id, quantity, true);
                    onClose();
                  }}
                  className="flex-1 min-w-[125px] px-4 py-3 rounded-md bg-[#C5A46D] text-[#252525] text-sm font-bold hover:bg-[#b5935a] transition-colors whitespace-nowrap"
                >
                  Buy Now (COD)
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="p-3 rounded-md border border-[#252525]/20 bg-white text-[#252525] hover:text-[#0B3D26] shrink-0"
                >
                  <Heart
                    className={`w-4 h-4 ${isWishlisted ? 'fill-[#0B3D26] text-[#0B3D26]' : ''}`}
                  />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#0B3D26]/30 bg-white text-[#0B3D26] text-xs sm:text-sm font-semibold hover:bg-[#EFECE3] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Directly on WhatsApp</span>
              </a>
            </div>

            <div className="pt-2 border-t border-[#252525]/10 space-y-4">
              <div
                role="tablist"
                aria-label="Product details tabs"
                className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFECE3] border border-[#252525]/10 w-fit"
              >
                {tabs.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-[#0B3D26] text-[#F7F5EF]'
                          : 'text-[#252525]/80 hover:text-[#0B3D26]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#252525]/85 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {product.certificationNote && (
                    <div className="rounded-lg bg-white border border-[#0B3D26]/20 p-3 flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#0B3D26] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#252525]/85 leading-relaxed">
                        {product.certificationNote}
                      </p>
                    </div>
                  )}

                  <div>
                    <h3 className="font-display text-sm font-bold text-[#252525] mb-2">
                      Key Highlights
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#252525]/80">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {product.packageIncludes && (
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#252525] mb-1.5">
                        Package Includes
                      </h3>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#252525]/80">
                        {product.packageIncludes.map((item) => (
                          <li key={item}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.benefits && (
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#252525] mb-1.5">
                        Benefits
                      </h3>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#252525]/80">
                        {product.benefits.map((b) => (
                          <li key={b}>· {b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'usage' && (
                <div className="space-y-3">
                  <div className="rounded-lg bg-[#EFECE3] p-4">
                    <h3 className="font-display text-sm font-bold text-[#0B3D26] mb-1">
                      {product.usageGuideTitle || 'How to Use'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#252525]/85 leading-relaxed">
                      {product.usageGuideText ||
                        'Ready for everyday use. Follow included label guidance for best results.'}
                    </p>
                  </div>

                  {product.disclaimer && (
                    <p className="text-xs text-[#252525]/70 leading-relaxed">
                      <strong>Note:</strong> {product.disclaimer}
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="space-y-3">
                  {product.specifications && (
                    <div className="rounded-lg bg-white border border-[#252525]/10 divide-y divide-[#252525]/10 text-xs">
                      {product.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-4 px-3.5 py-2.5">
                          <span className="text-[#252525]/70">{spec.label}</span>
                          <span className="font-semibold text-[#252525] text-right">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="rounded-lg bg-[#EFECE3] p-3.5 flex items-start gap-2.5 text-xs text-[#252525]/85">
                    <Truck className="w-4 h-4 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B3D26]">
                        Estimated Delivery: {STORE_CONFIG.estimatedDeliveryWindow}
                      </p>
                      <p className="mt-0.5 text-[#252525]/75">{STORE_CONFIG.deliverySummary}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
