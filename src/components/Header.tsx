import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_LOGO_IMAGE } from '../data/catalog';
import type { CategoryId } from '../types/store';

interface HeaderProps {
  activeCategory: CategoryId;
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  onSelectCategory: (category: CategoryId) => void;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS: { label: string; category?: CategoryId; sectionId: string }[] = [
  { label: 'Home', category: 'all', sectionId: 'top' },
  { label: 'Shop', category: 'all', sectionId: 'catalog' },
  { label: 'Organic & Wellness', category: 'organic-wellness', sectionId: 'catalog' },
  { label: 'Winter Collection', category: 'winter-collection', sectionId: 'catalog' },
  { label: 'Makeup & Beauty', category: 'makeup-beauty', sectionId: 'catalog' },
  { label: 'Kitchen & Home', category: 'kitchen-home', sectionId: 'catalog' },
];

export function Header({
  activeCategory,
  searchQuery,
  cartCount,
  wishlistCount,
  onSelectCategory,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onScrollToSection,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.category) {
      onSelectCategory(item.category);
    }
    onScrollToSection(item.sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="top"
      className="sticky top-0 z-40 bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[#252525]/10"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-1.5 -ml-1 text-[#252525] hover:text-[#0B3D26] rounded-md focus-visible:outline-2 focus-visible:outline-[#0B3D26] shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('all');
              onScrollToSection('top');
            }}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B3D26] rounded"
          >
            <img
              src={BRAND_LOGO_IMAGE}
              alt="MAKHMAALI STORE logo"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-9 w-auto object-contain"
            />
            <span className="font-display font-bold tracking-tight text-sm sm:text-lg text-[#0B3D26] whitespace-nowrap">
              MAKHMAALI STORE
            </span>
          </a>
        </div>

        <nav aria-label="Primary categories" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isSelected =
              (item.label === 'Shop' && activeCategory === 'all') ||
              (item.label !== 'Home' && item.label !== 'Shop' && item.category === activeCategory);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-[#0B3D26] ${
                  isSelected
                    ? 'text-[#0B3D26] border-[#0B3D26]'
                    : 'text-[#252525]/80 border-transparent hover:text-[#0B3D26] hover:border-[#C5A46D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search store catalog"
            aria-expanded={searchOpen}
            className="p-1.5 sm:p-2 text-[#252525] hover:text-[#0B3D26] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#0B3D26]"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative p-1.5 sm:p-2 text-[#252525] hover:text-[#0B3D26] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#0B3D26]"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0 min-w-[16px] h-4 px-1 rounded-full bg-[#C5A46D] text-[#252525] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-xs sm:text-sm font-semibold hover:bg-[#072A1A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#252525]/10 bg-[#EFECE3]/80 px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <label htmlFor="store-search-input" className="sr-only">
              Search products
            </label>
            <Search className="w-4 h-4 text-[#252525]/60 shrink-0" aria-hidden="true" />
            <input
              id="store-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onScrollToSection('catalog');
              }}
              placeholder="Search wellness, winter wear, beauty, kitchen & home..."
              className="w-full bg-white border border-[#252525]/15 rounded-md px-3 py-2 text-sm text-[#252525] placeholder:text-[#252525]/50 focus:outline-none focus:border-[#0B3D26]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#0B3D26] hover:underline whitespace-nowrap shrink-0 px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search bar"
              className="p-1.5 text-[#252525]/70 hover:text-[#252525]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#252525]/10 bg-[#F7F5EF] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="block w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-[#252525] hover:bg-[#EFECE3] hover:text-[#0B3D26] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
