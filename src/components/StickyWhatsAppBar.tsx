import { ShoppingBag } from 'lucide-react';
import { formatPrice, siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface StickyWhatsAppBarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

export function StickyWhatsAppBar({ cartCount, cartTotal, onOpenCart }: StickyWhatsAppBarProps) {
  return (
    <>
      {/* Mobile-first sticky bottom conversion bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[var(--color-brand-bg)] via-[var(--color-brand-bg)]/95 to-transparent pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 p-2 rounded-full bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] shadow-xl">
          {cartCount > 0 ? (
            <>
              <button
                type="button"
                onClick={onOpenCart}
                className="flex-1 inline-flex items-center justify-between gap-2 h-11 px-4 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] text-sm font-bold cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[var(--color-brand-accent)]" />
                  <span>{cartCount} {cartCount === 1 ? 'خدمة' : 'خدمات'}</span>
                </span>
                <span>{formatPrice(cartTotal)}</span>
              </button>
              <a
                href={buildQuickBookingUrl(
                  `السلام عليكم ${siteConfig.brand.name}، لدي استفسار سريع حول طلبي.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تواصل عبر الواتساب"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--color-brand-whatsapp)] text-white shrink-0 shadow-sm"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </>
          ) : (
            <>
              <a
                href={buildQuickBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                احجز استشارتك الآن
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center h-11 px-4 rounded-full bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-text)] text-xs font-bold shrink-0"
              >
                الخدمات
              </a>
            </>
          )}
        </div>
      </div>

      {/* Desktop floating WhatsApp booking / order button */}
      <div className="hidden md:flex fixed bottom-6 left-6 z-40 items-center gap-3">
        {cartCount > 0 && (
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 h-13 px-5 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-sm font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[var(--color-brand-accent)]" />
            <span>عرض الاستشارة ({cartCount})</span>
            <span className="pr-2 border-r border-white/25">{formatPrice(cartTotal)}</span>
          </button>
        )}

        <a
          href={buildQuickBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 h-13 px-5 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-sm font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all"
        >
          <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span>احجز استشارتك الآن</span>
        </a>
      </div>
    </>
  );
}
