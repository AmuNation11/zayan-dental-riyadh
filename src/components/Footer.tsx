import { Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const { brand, contact, location, footer } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] pt-14 pb-28 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-white/10 border border-[var(--color-brand-accent)]/50 text-[var(--color-brand-accent)] flex items-center justify-center font-display font-bold text-sm">
                {brand.monogram}
              </span>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold leading-none">
                  {brand.name}
                </span>
                <span className="block text-xs opacity-75 mt-1">{brand.englishName}</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed opacity-80 max-w-sm">
              {footer.blurb}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={buildQuickBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[var(--color-brand-whatsapp)] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="إنستغرام"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="البريد الإلكتروني"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[var(--color-brand-accent)] mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-2.5 text-sm opacity-85">
              <li>
                <a href="#featured" className="hover:opacity-100 hover:underline underline-offset-4">
                  الخدمات المميزة
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:opacity-100 hover:underline underline-offset-4">
                  خدمات العيادة
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:opacity-100 hover:underline underline-offset-4">
                  آراء المراجعين
                </a>
              </li>
              <li>
                <a href="#location" className="hover:opacity-100 hover:underline underline-offset-4">
                  الموقع وساعات العمل
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-[var(--color-brand-accent)] mb-4">
              الزيارة والتواصل
            </h3>
            <ul className="space-y-3 text-sm opacity-85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--color-brand-accent)]" />
                <span>
                  {location.addressLine1}
                  <br />
                  {location.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[var(--color-brand-accent)]" />
                <a
                  href={`tel:${contact.displayPhone.replace(/[^\d+]/g, '')}`}
                  dir="ltr"
                  className="hover:underline"
                >
                  {contact.displayPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[var(--color-brand-accent)]" />
                <a href={`mailto:${contact.email}`} className="hover:underline">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <p>
            © {year} {footer.copyrightOwner}. جميع الحقوق محفوظة.
          </p>
          <p>
            يمكن تعديل بيانات العيادة من <code className="px-1.5 py-0.5 rounded bg-white/10">src/config.json</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
