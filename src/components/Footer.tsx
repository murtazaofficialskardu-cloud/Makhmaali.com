import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { BRAND_LOGO_IMAGE } from '../data/catalog';
import { STORE_CONFIG } from '../data/storeConfig';
import type { CategoryId, PolicyDocId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/storeLogic';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenPolicy: (docId: PolicyDocId) => void;
}

export function Footer({
  onSelectCategory,
  onScrollToSection,
  onOpenPolicy,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem('makhmaali_newsletter_subscribers') || '[]'
      );
      if (Array.isArray(existing) && !existing.includes(email.trim())) {
        existing.push(email.trim());
        localStorage.setItem('makhmaali_newsletter_subscribers', JSON.stringify(existing));
      }
    } catch {
      // Ignore storage availability issues cleanly
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B3D26] text-[#F7F5EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded bg-[#F7F5EF]">
                <img
                  src={BRAND_LOGO_IMAGE}
                  alt="MAKHMAALI STORE logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display font-bold text-lg tracking-tight text-[#F7F5EF]">
                  MAKHMAALI STORE
                </p>
                <p className="text-xs text-[#C5A46D]">{STORE_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-[#F7F5EF]/80 leading-relaxed max-w-sm">
              Lifestyle, organic wellness, beauty, and seasonal essentials delivered across Pakistan.
            </p>
            <p className="text-xs text-[#F7F5EF]/70">
              Email: {STORE_CONFIG.supportEmail}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#C5A46D]">Quick Links</h3>
            <ul className="space-y-2 text-sm text-[#F7F5EF]/80">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onScrollToSection('top');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Launching Soon
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('faqs')}
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#C5A46D]">Categories</h3>
            <ul className="space-y-2 text-sm text-[#F7F5EF]/80">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('organic-wellness');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Organic & Wellness
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('winter-collection');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Winter Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('makeup-beauty');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Makeup & Beauty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('kitchen-home');
                    onScrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Kitchen & Home
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#C5A46D]">
                Customer Care & Updates
              </h3>
              <p className="mt-1 text-xs text-[#F7F5EF]/80">
                Restock alerts and new category launches.
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-md bg-[#F7F5EF]/10 border border-[#C5A46D]/40 px-3.5 py-2.5 text-xs text-[#F7F5EF]">
                <Check className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Subscribed — thank you for joining MAKHMAALI STORE!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Your Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 rounded-md bg-[#F7F5EF] px-3 py-2 text-xs text-[#252525] placeholder:text-[#252525]/55 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-3.5 py-2 rounded-md bg-[#C5A46D] text-[#252525] font-bold hover:bg-[#b5935a] transition-colors inline-flex items-center justify-center"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F7F5EF]/80 pt-1">
              <button
                type="button"
                onClick={() => onOpenPolicy('shipping')}
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Shipping & COD
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('returns')}
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Returns
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Terms
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#C5A46D]">
              <a
                href={STORE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline whitespace-nowrap"
              >
                Instagram
              </a>
              <a
                href={STORE_CONFIG.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline whitespace-nowrap"
              >
                Facebook
              </a>
              <a
                href={STORE_CONFIG.social.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline whitespace-nowrap"
              >
                TikTok
              </a>
              <a
                href={buildWhatsAppUrl(
                  STORE_CONFIG.whatsappDialDigits,
                  'Assalam-o-Alaikum MAKHMAALI STORE!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C5A46D] text-[#252525] font-semibold hover:bg-[#b5935a] transition-colors whitespace-nowrap"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F7F5EF]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F7F5EF]/70">
          <span>© {new Date().getFullYear()} MAKHMAALI STORE. All Rights Reserved.</span>
          <span>{STORE_CONFIG.domain}</span>
        </div>
      </div>
    </footer>
  );
}
