import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const navLinks = [
  { label: 'الخدمات المميزة', href: '#featured' },
  { label: 'خدمات العيادة', href: '#menu' },
  { label: 'آراء المراجعين', href: '#reviews' },
  { label: 'الموقع', href: '#location' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full">
      {siteConfig.brand.isAnnouncementEnabled && (
        <div className="bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] px-4 py-2 text-center text-xs font-medium">
          <a
            href={buildQuickBookingUrl(
              `السلام عليكم ${siteConfig.brand.name}، أرغب في حجز استشارة وتصميم الابتسامة عبر الواتساب.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto max-w-6xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-brand-accent)] shrink-0" />
            <span className="min-w-0 truncate">{siteConfig.brand.announcement}</span>
            <span className="underline underline-offset-2 font-bold whitespace-nowrap shrink-0 text-[var(--color-brand-accent)]">
              احجز استشارتك الآن ←
            </span>
          </a>
        </div>
      )}

      <nav
        aria-label="التنقل الرئيسي"
        className={`transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[var(--color-brand-surface)]/95 backdrop-blur-md border-[var(--color-brand-border)] shadow-sm'
            : 'bg-[var(--color-brand-bg)]/90 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-accent)] border border-[var(--color-brand-accent)]/40 flex items-center justify-center font-display font-bold text-sm tracking-tight group-hover:scale-105 transition-transform">
              {siteConfig.brand.monogram}
            </span>
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-bold tracking-tight text-[var(--color-brand-text)]">
                {siteConfig.brand.shortName}
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-[var(--color-brand-text-muted)] -mt-0.5">
                {siteConfig.brand.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href="#location"
              aria-label="موقع العيادة"
              className="hidden sm:inline-flex md:hidden items-center justify-center w-10 h-10 rounded-full border border-[var(--color-brand-border)] text-[var(--color-brand-text)] hover:bg-[var(--color-brand-surface-alt)] transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 h-10 px-3.5 rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] text-[var(--color-brand-text)] text-sm font-semibold hover:border-[var(--color-brand-primary)]/40 hover:bg-[var(--color-brand-surface-alt)] transition-all cursor-pointer"
              aria-label={`فتح قائمة الاستشارات (${cartCount} خدمات)`}
            >
              <ShoppingBag className="w-4 h-4 text-[var(--color-brand-primary)]" />
              <span className="hidden sm:inline">حجوزاتي</span>
              {cartCount > 0 ? (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[var(--color-brand-accent)] text-white text-[11px] font-bold">
                  {cartCount}
                </span>
              ) : (
                <span className="hidden sm:inline text-xs font-medium text-[var(--color-brand-text-muted)]">
                  0
                </span>
              )}
            </button>

            <a
              href={buildQuickBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[var(--color-brand-accent)]" />
              احجز استشارتك الآن
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="تبديل القائمة"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] text-[var(--color-brand-text)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] animate-fade-in">
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[var(--color-brand-text)] hover:bg-[var(--color-brand-surface-alt)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[var(--color-brand-border)]">
                <a
                  href={buildQuickBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-sm font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  احجز استشارتك الآن
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
