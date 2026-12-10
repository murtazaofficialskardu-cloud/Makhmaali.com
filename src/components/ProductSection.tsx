import { Heart, MessageCircle, ShoppingCart, Sparkles } from 'lucide-react';
import { ACTIVE_PRODUCTS, COMING_SOON_PRODUCTS } from '../data/catalog';
import { STORE_CONFIG } from '../data/storeConfig';
import type { CategoryId, Product } from '../types/store';
import {
  buildWhatsAppUrl,
  calculateDiscountPercent,
  filterProductsByCategoryAndQuery,
  formatPkr,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductSectionProps {
  activeCategory: CategoryId;
  searchQuery: string;
  wishlistIds: string[];
  onSelectCategory: (category: CategoryId) => void;
  onResetFilters: () => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Available' },
  { id: 'organic-wellness', label: 'Organic & Wellness' },
  { id: 'winter-collection', label: 'Winter Collection' },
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
  const effectiveActiveTab: CategoryId =
    activeCategory === 'organic-wellness' || activeCategory === 'winter-collection'
      ? activeCategory
      : 'all';

  const filteredProducts = filterProductsByCategoryAndQuery(
    ACTIVE_PRODUCTS,
    effectiveActiveTab,
    searchQuery
  );

  const visibleUpcoming =
    activeCategory === 'makeup-beauty' ||
    activeCategory === 'kitchen-home' ||
    activeCategory === 'winter-collection'
      ? COMING_SOON_PRODUCTS.filter((item) => item.categoryId === activeCategory)
      : COMING_SOON_PRODUCTS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-14">
      <section id="catalog" aria-labelledby="featured-products-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="featured-products-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#252525] tracking-tight"
            >
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-[#252525]/70">
              Launch offers now active across our curated essentials.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter available products"
            className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE3] border border-[#252525]/10 self-start md:self-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const selected = effectiveActiveTab === tab.id;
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
          <div className="mb-5 flex items-center justify-between gap-3 rounded-lg bg-[#EFECE3] px-4 py-2.5 text-sm">
            <span>
              Showing results for <strong>“{searchQuery}”</strong> ({filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'item' : 'items'})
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

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#252525]/10 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#252525]">
              No matching live products found
            </p>
            <p className="mt-1 text-sm text-[#252525]/70">
              Try clearing your filter or explore our upcoming Coming Soon lines below.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 px-5 py-2.5 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors"
            >
              Show All Available Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const primaryVariant = product.variants[0];
              const discountPct = calculateDiscountPercent(
                primaryVariant.price,
                primaryVariant.compareAtPrice
              );
              const isWishlisted = wishlistIds.includes(product.id);
              const quickOrderUrl = buildWhatsAppUrl(
                STORE_CONFIG.whatsappDialDigits,
                `Assalam-o-Alaikum MAKHMAALI STORE! I would like to order ${product.name} (${primaryVariant.label}) at ${formatPkr(primaryVariant.price)}.`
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

                    {product.badgeText && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B3D26] text-[#F7F5EF] text-[11px] font-semibold tracking-wide">
                        {product.badgeText}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#252525]/65">
                      <span className="font-medium text-[#0B3D26]">{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {product.variants.length > 1
                          ? product.variants.map((v) => v.label.replace(' Pouch', '')).join(' / ')
                          : primaryVariant.label}
                      </span>
                      {product.verifiedLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#8A6A38]">
                            {product.verifiedLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="mt-1.5 text-left font-display text-lg font-bold text-[#252525] group-hover:text-[#0B3D26] transition-colors line-clamp-2"
                    >
                      {product.name}
                    </button>

                    <p className="mt-1.5 text-sm text-[#252525]/75 line-clamp-2 flex-1">
                      {product.shortDescription}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#252525]/10 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-display text-lg font-bold text-[#0B3D26] tabular-nums">
                          {formatPkr(primaryVariant.price)}
                        </span>
                        {primaryVariant.compareAtPrice && (
                          <span className="text-xs text-[#252525]/50 line-through tabular-nums">
                            {formatPkr(primaryVariant.compareAtPrice)}
                          </span>
                        )}
                        {discountPct !== null && (
                          <span className="text-xs font-semibold text-[#8A6A38]">
                            -{discountPct}%
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={quickOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Order ${product.name} on WhatsApp`}
                          title="Order on WhatsApp"
                          className="p-2 rounded-md border border-[#0B3D26]/25 text-[#0B3D26] hover:bg-[#EFECE3] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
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
      </section>

      <section id="upcoming" aria-labelledby="upcoming-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="upcoming-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#252525] tracking-tight"
            >
              Upcoming Collections
            </h2>
            <p className="mt-1 text-sm text-[#252525]/70">
              Expanding soon across Makeup & Beauty, Kitchen & Home, and Women’s Winter Wear.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {visibleUpcoming.map((item) => {
            const notifyUrl = buildWhatsAppUrl(
              STORE_CONFIG.whatsappDialDigits,
              `Assalam-o-Alaikum MAKHMAALI STORE! Please notify me when "${item.name}" launches.`
            );
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-xl bg-white border border-[#252525]/10 overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-[#EFECE3] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.name}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#252525]/85 text-[#F7F5EF] text-[11px] font-semibold tracking-wide">
                    Coming Soon
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <p className="text-xs font-medium text-[#8A6A38]">
                    {item.categoryLabel} · Upcoming Launch
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#252525]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#252525]/75 flex-1">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#252525]/10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#252525]/70">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                      <span>Coming Soon</span>
                    </span>
                    <a
                      href={notifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#0B3D26]/30 text-[#0B3D26] text-xs font-semibold hover:bg-[#0B3D26] hover:text-[#F7F5EF] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Notify on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
