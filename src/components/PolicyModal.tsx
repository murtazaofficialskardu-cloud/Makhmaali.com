import { useEffect } from 'react';
import { X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import type { PolicyDocId } from '../types/store';

interface PolicyModalProps {
  docId: PolicyDocId | null;
  onClose: () => void;
}

const POLICY_CONTENT: Record<
  PolicyDocId,
  { title: string; paragraphs: string[] }
> = {
  shipping: {
    title: 'Shipping & Cash on Delivery (COD)',
    paragraphs: [
      'MAKHMAALI STORE offers Cash on Delivery (COD) nationwide across Pakistan. Standard courier delivery fees and estimated transit days are confirmed directly prior to order dispatch.',
      'Once your COD order is placed online or via WhatsApp (+92-3369806433), our team verifies your delivery city and complete address before dispatching your parcel.',
    ],
  },
  returns: {
    title: 'Returns & Exchange Policy',
    paragraphs: [
      'If an item arrives damaged, incomplete, or incorrect, please message our WhatsApp support team (+92-3369806433) within 48 hours of delivery with your order number and parcel photo.',
      `For official written inquiries, contact ${STORE_CONFIG.supportEmail}. Opened consumables (Tumuro Wild Thyme pouches or Shilajit jars with broken safety seals) are eligible only if defective or damaged upon arrival.`,
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Customer names, phone numbers, and shipping addresses submitted during Cash on Delivery checkout are used strictly to process orders and arrange courier delivery across Pakistan.',
      'We never sell or share customer contact records with unauthorized third parties.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'All prices are listed in Pakistani Rupees (PKR). Promotional discounts (such as launch pricing on Tumuro Wild Thyme) apply while active on the storefront.',
      'Herbal tea and Shilajit resin products are natural wellness items verified for safety; customers with medical conditions, allergies, or who are pregnant/nursing should consult their healthcare provider before consumption.',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    paragraphs: [
      'Q: Is your Himalayan Shilajit lab tested? — Yes. Our 30g Himalayan Shilajit is independently tested and PCSIR lab-certified for purity and safety.',
      'Q: How do I brew Tumuro Wild Thyme Tea? — Whether using an electric kettle or a stovetop utensil, adjust by quantity: for 2–3 people, add 1 teaspoon and boil/simmer for 5–7 minutes (or approx. 1/2 tsp per single cup). Strain warm and optionally add honey or sugar.',
      'Q: How do I order Upcoming Collections? — Makeup & Beauty, Kitchen & Home, and Women’s Winter Collection are marked Coming Soon. Tap "Notify on WhatsApp" on any upcoming card to request launch alerts.',
    ],
  },
  contact: {
    title: 'Contact MAKHMAALI STORE',
    paragraphs: [
      `WhatsApp & Direct Orders: ${STORE_CONFIG.whatsappNumberDisplay}`,
      `Email Support: ${STORE_CONFIG.supportEmail}`,
      `Support Hours: ${STORE_CONFIG.supportHours}`,
      `Social Channels: Instagram (${STORE_CONFIG.social.instagramHandle}) · Facebook (${STORE_CONFIG.social.facebookHandle}) · TikTok (${STORE_CONFIG.social.tiktokHandle})`,
    ],
  },
};

export function PolicyModal({ docId, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!docId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docId, onClose]);

  if (!docId) return null;
  const content = POLICY_CONTENT[docId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252525]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-[#F7F5EF] border border-[#252525]/15 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#252525]/10">
          <h2 id="policy-modal-title" className="font-display text-xl font-bold text-[#0B3D26]">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy information"
            className="p-2 rounded-md text-[#252525]/70 hover:text-[#252525] hover:bg-[#EFECE3]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5 text-sm text-[#252525]/85 leading-relaxed">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
