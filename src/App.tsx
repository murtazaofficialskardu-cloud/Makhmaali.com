import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategorySection } from './components/CategorySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PolicyModal } from './components/PolicyModal';
import { ProductModal } from './components/ProductModal';
import { ProductSection } from './components/ProductSection';
import { PromoAndTrustSection } from './components/PromoAndTrustSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import type {
  CartItem,
  CategoryId,
  ConfirmedOrder,
  PolicyDocId,
  Product,
} from './types/store';
import {
  addCartItem,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/storeLogic';

const CART_STORAGE_KEY = 'makhmaali_cart_v1';
const WISHLIST_STORAGE_KEY = 'makhmaali_wishlist_v1';
const ORDERS_STORAGE_KEY = 'makhmaali_orders_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => readStoredJson(CART_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStoredJson(WISHLIST_STORAGE_KEY, [])
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialView, setCartInitialView] = useState<'cart' | 'checkout'>('cart');
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [policyDoc, setPolicyDoc] = useState<PolicyDocId | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (
    product: Product,
    variantId: string,
    quantity: number,
    openCheckout = false
  ) => {
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    setCart((prev) =>
      addCartItem(
        prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          variantLabel: variant.label,
          unitPrice: variant.price,
          compareAtPrice: variant.compareAtPrice,
          image: product.images[0],
        },
        quantity
      )
    );

    if (openCheckout) {
      setCartInitialView('checkout');
      setCartOpen(true);
    } else {
      setCartInitialView('cart');
      setToastMessage(`Added ${product.name} to cart`);
    }
  };

  const handleQuickAdd = (product: Product, variantId?: string) => {
    handleAddToCart(product, variantId ?? product.variants[0].id, 1, false);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    try {
      const existing = readStoredJson<ConfirmedOrder[]>(ORDERS_STORAGE_KEY, []);
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing]));
    } catch {
      // Ignore storage quota errors cleanly
    }
    setCart([]);
  };

  const totals = calculateCartTotals(cart);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#252525] overflow-x-clip">
      <Header
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        cartCount={totals.totalItems}
        wishlistCount={wishlistIds.length}
        onSelectCategory={setActiveCategory}
        onSearchChange={setSearchQuery}
        onOpenCart={() => {
          setCartInitialView('cart');
          setCartOpen(true);
        }}
        onOpenWishlist={() => setWishlistOpen(true)}
        onScrollToSection={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection onShopNow={() => scrollToSection('catalog')} />

        <CategorySection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onScrollToSection={scrollToSection}
        />

        <ProductSection
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          wishlistIds={wishlistIds}
          onSelectCategory={setActiveCategory}
          onResetFilters={() => {
            setActiveCategory('all');
            setSearchQuery('');
          }}
          onOpenProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
        />

        <PromoAndTrustSection
          onExploreCategory={(cat) => {
            setActiveCategory(cat);
            scrollToSection('catalog');
          }}
        />
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onScrollToSection={scrollToSection}
        onOpenPolicy={setPolicyDoc}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 rounded-lg bg-[#0B3D26] text-[#F7F5EF] px-4 py-3 shadow-lg flex items-center gap-3 text-xs font-semibold border border-[#C5A46D]/40"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartInitialView('cart');
              setCartOpen(true);
            }}
            className="text-[#C5A46D] hover:underline whitespace-nowrap"
          >
            View Cart
          </button>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        initialView={cartInitialView}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={(key, delta) =>
          setCart((prev) => updateCartItemQuantity(prev, key, delta))
        }
        onRemoveItem={(key) => setCart((prev) => removeCartItem(prev, key))}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleQuickAdd}
        onOpenProduct={setSelectedProduct}
      />

      <PolicyModal docId={policyDoc} onClose={() => setPolicyDoc(null)} />
    </div>
  );
}
