import { useEffect } from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { ACTIVE_PRODUCTS } from '../data/catalog';
import type { Product } from '../types/store';
import { formatPkr } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onOpenProduct,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = ACTIVE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-heading"
      className="fixed inset-0 z-50 flex justify-end bg-[#252525]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F7F5EF] border-l border-[#252525]/15 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#252525]/10 bg-white">
          <h2 id="wishlist-heading" className="font-display text-lg font-bold text-[#0B3D26]">
            Saved Wishlist ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-2 rounded-md text-[#252525]/70 hover:text-[#252525] hover:bg-[#EFECE3]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-[#0B3D26]/35 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-[#252525]">No saved items yet</p>
              <p className="mt-1 text-sm text-[#252525]/70">
                Tap the heart icon on any product card to bookmark it here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl bg-white border border-[#252525]/10 p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onOpenProduct(product);
                      onClose();
                    }}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE3] shrink-0"
                  >
                    <ResilientImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenProduct(product);
                          onClose();
                        }}
                        className="text-left font-display text-sm font-bold text-[#252525] hover:text-[#0B3D26] line-clamp-2"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="p-1 text-[#252525]/50 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-1 font-display text-sm font-bold text-[#0B3D26] tabular-nums">
                      {formatPkr(product.variants[0].price)}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        onMoveToCart(product);
                        onClose();
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0B3D26] text-[#F7F5EF] text-xs font-semibold hover:bg-[#072A1A]"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
