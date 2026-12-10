import { ArrowRight, Leaf, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { WINTER_EDITORIAL_IMAGE } from '../data/catalog';
import { STORE_CONFIG } from '../data/storeConfig';
import type { CategoryId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface PromoAndTrustSectionProps {
  onExploreCategory: (category: CategoryId) => void;
}

export function PromoAndTrustSection({ onExploreCategory }: PromoAndTrustSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappDialDigits,
    'Assalam-o-Alaikum MAKHMAALI STORE! I would like to inquire about your products.'
  );

  return (
    <section
      aria-label="Featured collections and quality guarantees"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="relative overflow-hidden rounded-xl bg-[#0B3D26] text-[#F7F5EF] p-7 sm:p-8 flex items-center justify-between gap-6">
          <div className="relative z-10 max-w-xs">
            <p className="text-xs font-semibold tracking-wide text-[#C5A46D] mb-1.5">
              Seasonal Essentials
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-balance">
              Winter Collection
            </h3>
            <p className="mt-2 text-sm text-[#F7F5EF]/80">
              Stay warm outdoors with our knitted beanie cap & face mask set, with Women’s winter wear coming soon.
            </p>
            <button
              type="button"
              onClick={() => onExploreCategory('winter-collection')}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C5A46D] text-[#252525] text-xs font-bold hover:bg-[#b5935a] transition-colors whitespace-nowrap"
            >
              <span>Shop Winter</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="hidden sm:block w-40 h-44 rounded-lg overflow-hidden shrink-0 border border-[#F7F5EF]/15">
            <ResilientImage
              src={WINTER_EDITORIAL_IMAGE}
              alt="Men's winter knitted beanie cap and fleece neck warmer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#EFECE3] border border-[#252525]/10 text-[#252525] p-7 sm:p-8 flex items-center justify-between gap-6">
          <div className="relative z-10 max-w-xs">
            <p className="text-xs font-semibold tracking-wide text-[#0B3D26] mb-1.5">
              Pure Botanical Wellness
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#0B3D26] text-balance">
              Organic & Wellness
            </h3>
            <p className="mt-2 text-sm text-[#252525]/80">
              PCSIR-certified Himalayan Shilajit (30g) and handpicked Tumuro wild thyme tea — limited launch offers active.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExploreCategory('organic-wellness')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-xs font-bold hover:bg-[#072A1A] transition-colors whitespace-nowrap"
              >
                <span>Shop Organic</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden sm:block w-40 h-44 rounded-lg overflow-hidden shrink-0 border border-[#252525]/10">
            <ResilientImage
              src="/assets/aistudio/shilajit_e5f6b3b8.jpeg"
              alt="Pure Himalayan Shilajit resin jar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 rounded-xl bg-white border border-[#252525]/10 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <Truck className="w-5 h-5 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="font-display text-sm font-bold text-[#252525]">
              Cash on Delivery
            </h4>
            <p className="text-xs text-[#252525]/70 mt-0.5">
              Pay conveniently at your doorstep anywhere in Pakistan.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="font-display text-sm font-bold text-[#252525]">
              PCSIR Lab Verified
            </h4>
            <p className="text-xs text-[#252525]/70 mt-0.5">
              Shilajit resin independently tested & certified for purity.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Leaf className="w-5 h-5 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="font-display text-sm font-bold text-[#252525]">
              100% Natural & Organic
            </h4>
            <p className="text-xs text-[#252525]/70 mt-0.5">
              Clean mountain botanicals and pure natural ingredients.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MessageCircle className="w-5 h-5 text-[#0B3D26] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="font-display text-sm font-bold text-[#252525]">
              WhatsApp Assistance
            </h4>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold text-[#0B3D26] hover:underline"
            >
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
