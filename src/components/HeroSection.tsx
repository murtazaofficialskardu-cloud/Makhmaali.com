import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/catalog';
import { STORE_CONFIG } from '../data/storeConfig';
import { buildWhatsAppUrl } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onShopNow: () => void;
}

export function HeroSection({ onShopNow }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappDialDigits,
    'Assalam-o-Alaikum MAKHMAALI STORE! I would like to inquire or place an order.'
  );

  return (
    <section aria-label="MAKHMAALI STORE showcase" className="relative bg-[#EFECE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="relative overflow-hidden rounded-xl border border-[#252525]/10 bg-[#EFECE3] min-h-[390px] sm:min-h-[450px] lg:min-h-[500px] flex items-center">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt="MAKHMAALI STORE folded knitwear, luxury shopping bags, and botanical essentials"
            className="absolute inset-0 w-full h-full object-cover object-right"
            fallbackLabel="MAKHMAALI STORE Showcase"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F7F5EF] via-[#F7F5EF]/90 sm:via-[#F7F5EF]/80 to-[#F7F5EF]/20"
          />

          <div className="relative z-10 max-w-xl px-6 sm:px-10 lg:px-14 py-10 sm:py-12">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#8A6A38] mb-2">
              Discover More. Live Better.
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B3D26] tracking-tight leading-[1.08] text-balance">
              MAKHMAALI STORE
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#252525]/85 leading-relaxed max-w-md">
              Curated organic Himalayan wellness, pure Shilajit resin, wild thyme herbal tea, and cold-weather essentials — crafted for everyday living.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#0B3D26] text-[#F7F5EF] text-sm font-semibold hover:bg-[#072A1A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#0B3D26]/30 bg-[#F7F5EF]/90 text-[#0B3D26] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B3D26]"
              >
                <MessageCircle className="w-4 h-4 text-[#0B3D26]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
