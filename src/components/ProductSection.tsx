import { useState } from 'react';
import { ArrowUpDown, Heart, MessageCircle, ShoppingCart, Sparkles } from 'lucide-react';
import { ACTIVE_PRODUCTS, COMING_SOON_PRODUCTS } from '../data/catalog';
import { STORE_CONFIG } from '../data/storeConfig';
import type { CategoryId, Product, SortOption } from '../types/store';
import {
  buildWhatsAppUrl,
  calculateDiscountPercent,
  calculateSavingsAmount,
  filterProductsByCategoryAndQuery,
  formatPkr,
  sortProducts,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductSectionProps {
  activeCategory: CategoryId;
  searchQuery: string;
  wishlistIds: string[];
  onSelectCategory: (category: CategoryId) => void;
  onResetFilters: () => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, variantId?: string) => void;
  onToggleWishlist: (productId: string) => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'organic-wellness', label: 'Organic & Wellness' },
  { id: 'winter-collection', label: 'Winter Collection' },
  { id: 'makeup-beauty', label: 'Makeup & Beauty' },
  { id: 'kitchen-home', label: 'Kitchen & Home' },
];

export function ProductSection({
  activeCategory,
  searchQuery,
  wishlistIds,
  onSelectCategory,
  onResetFilters,
  onOpenProduct,
  onQuickAdd,
  onToggleWishlist,
}: ProductSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const filteredActive = sortProducts(
    filterProductsByCategoryAndQuery(ACTIVE_PRODUCTS, activeCategory, searchQuery),
    sortBy
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleUpcoming = COMING_SOON_PRODUCTS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return `${item.name} ${item.categoryLabel} ${item.description}`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10"
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="catalog-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#252525] tracking-tight"
            >
              Shop Store Catalog
            </h2>
            <p className="mt-1 text-sm text-[#252525]/70">
              Active launch deals and upcoming seasonal categories in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <label htmlFor="catalog-sort" className="text-xs font-medium text-[#252525]/70 flex items-center gap-1 whitespace-nowrap">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#0B3D26]" aria-hidden="true" />
              <span>Sort By</span>
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md bg-white border border-[#252525]/15 px-3 py-1.5 text-xs font-semibold text-[#252525] focus:outline-none focus:border-[#0B3D26]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="discount-desc">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter catalog by category"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#EFECE3] border border-[#252525]/10 w-fit max-w-full"
        >
          {FILTER_TABS.map((tab) => {
            const selected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onSelectCategory(tab.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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
      </div>

      {searchQuery.trim() && (
        <div className="flex items-center justify-between gap-3 rounded-lg bg-[#EFECE3] px-4 py-2.5 text-sm">
          <span>
            Showing results for <strong>“{searchQuery}”</strong> (
            {filteredActive.length + visibleUpcoming.length}{' '}
            {filteredActive.length + visibleUpcoming.length === 1 ? 'item' : 'items'})
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-[#0B3D26] hover:underline whitespace-nowrap"
          >
            Reset Search
          </button>
        </div>
      )}

      {filteredActive.length === 0 && visibleUpcoming.length === 0 ? (
        <div className="rounded-xl border border-[#252525]/10 bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-[#252525]">
            No matching items found
          </p>
          <p className="mt-1 text-sm text-[#252525]/70">
            Clear your search or view all store departments.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-5 py-2.5 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors"
          >
            Show All Items
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredActive.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredActive.map((product) => {
                const activeVariantId =
                  selectedVariants[product.id] ?? product.variants[0].id;
                const activeVariant =
                  product.variants.find((v) => v.id === activeVariantId) ??
                  product.variants[0];
                const discountPct = calculateDiscountPercent(
                  activeVariant.price,
                  activeVariant.compareAtPrice
                );
                const savingsAmt = calculateSavingsAmount(
                  activeVariant.price,
                  activeVariant.compareAtPrice
                );
                const isWishlisted = wishlistIds.includes(product.id);
                const quickOrderUrl = buildWhatsAppUrl(
                  STORE_CONFIG.whatsappDialDigits,
                  `Assalam-o-Alaikum MAKHMAALI STORE! I would like to order ${product.name} (${activeVariant.label}) at ${formatPkr(activeVariant.price)}.`
                );

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col rounded-xl bg-white border border-[#252525]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] bg-[#EFECE3] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="w-full h-full block focus-visible:outline-2 focus-visible:outline-[#0B3D26]"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ResilientImage
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          fallbackLabel={product.name}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#252525] hover:text-[#0B3D26] border border-[#252525]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#0B3D26]"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isWishlisted ? 'fill-[#0B3D26] text-[#0B3D26]' : ''
                          }`}
                        />
                      </button>

                      {discountPct !== null && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B3D26] text-[#F7F5EF] text-[11px] font-semibold tracking-wide tabular-nums">
                          Save {formatPkr(savingsAmt)} (-{discountPct}%)
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col flex-1 p-5">
                      <p className="text-xs text-[#252525]/70 truncate">
                        <span className="font-semibold text-[#0B3D26]">{product.categoryLabel}</span>
                        {product.verifiedLabel && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-[#8A6A38]">
                              {product.verifiedLabel}
                            </span>
                          </>
                        )}
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="mt-1.5 text-left font-display text-lg font-bold text-[#252525] group-hover:text-[#0B3D26] transition-colors line-clamp-2"
                      >
                        {product.name}
                      </button>

                      <div
                        className="mt-3 flex flex-wrap items-center gap-1.5"
                        role="group"
                        aria-label={`Select pack or option for ${product.name}`}
                      >
                        {product.variants.map((variant) => {
                          const isSelected = variant.id === activeVariant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [product.id]: variant.id,
                                }))
                              }
                              aria-pressed={isSelected}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#0B3D26] text-[#F7F5EF] border-[#0B3D26]'
                                  : 'bg-[#F7F5EF] text-[#252525]/80 border-[#252525]/15 hover:border-[#0B3D26]/50'
                              }`}
                            >
                              {variant.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-auto pt-4 mt-4 border-t border-[#252525]/10 flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="font-display text-lg font-bold text-[#0B3D26] tabular-nums">
                            {formatPkr(activeVariant.price)}
                          </span>
                          {activeVariant.compareAtPrice && (
                            <span className="text-xs text-[#252525]/50 line-through tabular-nums">
                              {formatPkr(activeVariant.compareAtPrice)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={quickOrderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Order ${product.name} (${activeVariant.label}) on WhatsApp`}
                            title="Order on WhatsApp"
                            className="p-2 rounded-md border border-[#0B3D26]/25 text-[#0B3D26] hover:bg-[#EFECE3] transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            onClick={() => onQuickAdd(product, activeVariant.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-xs font-semibold hover:bg-[#072A1A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {visibleUpcoming.length > 0 && (
            <div id="upcoming" className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#252525] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Launching Soon</span>
                </h3>
                {activeCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="text-xs font-semibold text-[#0B3D26] hover:underline whitespace-nowrap"
                  >
                    View All Categories
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {visibleUpcoming.map((item) => {
                  const notifyUrl = buildWhatsAppUrl(
                    STORE_CONFIG.whatsappDialDigits,
                    `Assalam-o-Alaikum MAKHMAALI STORE! Please notify me when "${item.name}" launches.`
                  );
                  return (
                    <article
                      key={item.id}
                      className="flex items-center gap-4 rounded-xl bg-white border border-[#252525]/10 p-3.5"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE3] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          fallbackLabel={item.name}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-[#8A6A38] truncate">
                          {item.categoryLabel} · Coming Soon
                        </p>
                        <h4 className="font-display text-sm font-bold text-[#252525] truncate mt-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#252525]/70 truncate mt-0.5">
                          {item.description}
                        </p>
                        <a
                          href={notifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-[#0B3D26] hover:underline whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Notify on WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
