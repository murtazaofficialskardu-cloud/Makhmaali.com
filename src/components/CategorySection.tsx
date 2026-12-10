import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { CategoryId } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CategorySectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function CategorySection({
  activeCategory,
  onSelectCategory,
  onScrollToSection,
}: CategorySectionProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2
            id="categories-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#252525] tracking-tight"
          >
            Shop By Category
          </h2>
          <p className="mt-1 text-sm text-[#252525]/70">
            Active Himalayan essentials alongside upcoming seasonal collections.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectCategory('all');
            onScrollToSection('catalog');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3D26] hover:text-[#072A1A] transition-colors whitespace-nowrap"
        >
          <span>Explore All</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                onSelectCategory(category.id);
                onScrollToSection(category.status === 'active' ? 'catalog' : 'upcoming');
              }}
              className={`group text-left rounded-xl overflow-hidden bg-white border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#0B3D26] ${
                isSelected
                  ? 'border-[#0B3D26] shadow-sm'
                  : 'border-[#252525]/10 hover:border-[#0B3D26]/40 hover:shadow-sm'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE3]">
                <ResilientImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackLabel={category.name}
                />
              </div>

              <div className="p-4">
                <p className="text-xs font-medium text-[#8A6A38] tracking-wide mb-1">
                  {category.itemCountLabel}
                </p>
                <h3 className="font-display text-base font-bold text-[#252525] group-hover:text-[#0B3D26] transition-colors">
                  {category.name}
                </h3>
                <p className="mt-1 text-xs text-[#252525]/70 line-clamp-2">
                  {category.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
