import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Copy,
  Check,
  Navigation,
  Car,
  Truck,
  ExternalLink,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  const { location, contact, brand } = siteConfig;
  const [copied, setCopied] = useState(false);

  const todayIndex = new Date().getDay(); // 0 = Sunday
  const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const todayName = dayNames[todayIndex];

  const fullAddress = `${location.addressLine1}، ${location.addressLine2}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <section
      id="location"
      className="py-16 sm:py-22 bg-[var(--color-brand-surface-alt)]/60 border-t border-[var(--color-brand-border)] scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl mb-9 sm:mb-11">
          <p className="text-xs font-bold text-[var(--color-brand-accent)] mb-2">
            {location.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-brand-text)]">
            {location.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-brand-text-muted)]">
            {location.landmark} · {location.serviceRadius}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive-style Vector Map Placeholder */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-[28px] overflow-hidden border border-[var(--color-brand-border)] bg-[#E8EEF5] shadow-sm">
              {/* Stylized Riyadh Map SVG */}
              <svg
                viewBox="0 0 800 520"
                className="absolute inset-0 w-full h-full object-cover"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="800" height="520" fill="#E8EFF7" />

                {/* Plaza / Park Zones */}
                <rect x="40" y="45" width="180" height="125" rx="18" fill="#D4E2DC" />
                <rect x="545" y="295" width="215" height="175" rx="22" fill="#D4E2DC" />
                <circle cx="130" cy="110" r="24" fill="#BDD2C9" />
                <circle cx="640" cy="365" r="32" fill="#BDD2C9" />

                {/* City blocks */}
                <g fill="#D8E2EE">
                  <rect x="255" y="55" width="95" height="65" rx="8" />
                  <rect x="368" y="65" width="130" height="55" rx="8" />
                  <rect x="530" y="50" width="105" height="75" rx="8" />
                  <rect x="655" y="60" width="110" height="65" rx="8" />
                  <rect x="55" y="215" width="150" height="80" rx="8" />
                  <rect x="255" y="330" width="120" height="110" rx="8" />
                  <rect x="400" y="340" width="105" height="90" rx="8" />
                  <rect x="60" y="345" width="135" height="95" rx="8" />
                  <rect x="545" y="185" width="115" height="75" rx="8" />
                  <rect x="680" y="180" width="90" height="80" rx="8" />
                </g>

                {/* Highlighted restaurant block */}
                <rect
                  x="335"
                  y="185"
                  width="135"
                  height="95"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="var(--color-brand-primary)"
                  strokeWidth="2.5"
                  strokeOpacity="0.35"
                />

                {/* Secondary Roads */}
                <g stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round">
                  <line x1="0" y1="150" x2="800" y2="150" />
                  <line x1="0" y1="310" x2="800" y2="310" />
                  <line x1="230" y1="0" x2="230" y2="520" />
                  <line x1="518" y1="0" x2="518" y2="520" />
                </g>

                {/* Main Avenue Diagonal (Tahlia St) */}
                <path
                  d="M -20 420 Q 320 280 820 120"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                <path
                  d="M -20 420 Q 320 280 820 120"
                  fill="none"
                  stroke="#C89B3C"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="10 12"
                />

                {/* Subtle Map Labels */}
                <text
                  x="130"
                  y="114"
                  textAnchor="middle"
                  fill="#3C5E53"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Tajawal, sans-serif"
                >
                  حديقة {location.city}
                </text>
                <text
                  x="650"
                  y="390"
                  textAnchor="middle"
                  fill="#3C5E53"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Tajawal, sans-serif"
                >
                  {location.city}
                </text>
                <text
                  x="130"
                  y="144"
                  textAnchor="middle"
                  fill="#5A6C80"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Tajawal, sans-serif"
                >
                  {location.addressLine1}
                </text>
                <text
                  x="630"
                  y="304"
                  textAnchor="middle"
                  fill="#5A6C80"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Tajawal, sans-serif"
                >
                  الطريق الرئيسي
                </text>
              </svg>

              {/* Top-right Map Badge */}
              <div className="absolute top-4 right-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-brand-surface)]/95 backdrop-blur-md border border-[var(--color-brand-border)] shadow-sm text-xs font-semibold text-[var(--color-brand-text)]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{location.neighborhood}</span>
                <span className="hidden sm:inline text-[var(--color-brand-text-muted)] font-normal" dir="ltr">
                  · {location.coordinatesLabel}
                </span>
              </div>

              {/* Pulsing Brand Pin */}
              <div className="absolute top-[44%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="mb-2 px-3.5 py-1.5 rounded-xl bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] shadow-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 border border-[var(--color-brand-accent)]/40">
                  <span>{brand.shortName}</span>
                  <span className="text-[var(--color-brand-accent)] font-normal">· {location.city}</span>
                </div>
                <div className="relative flex items-center justify-center">
                  <span className="animate-pin-pulse absolute w-10 h-10 rounded-full bg-[var(--color-brand-accent)]/55" />
                  <span className="relative w-11 h-11 rounded-full bg-[var(--color-brand-accent)] text-white shadow-lg ring-4 ring-white flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Bottom Map Overlay Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[var(--color-brand-surface)]/95 backdrop-blur-md border border-[var(--color-brand-border)] shadow-lg">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--color-brand-text)] truncate">
                    {location.addressLine1}
                  </p>
                  <p className="text-[11px] text-[var(--color-brand-text-muted)] truncate">
                    {location.addressLine2}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] text-xs font-semibold text-[var(--color-brand-text)] hover:bg-[var(--color-brand-surface-alt)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ
                      </>
                    )}
                  </button>
                  <a
                    href={location.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-xs font-bold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
                    الاتجاهات
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Hours Card */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-[var(--color-brand-surface)] rounded-[28px] border border-[var(--color-brand-border)] p-6 shadow-xs flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-brand-border)]">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-xl bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-primary)] flex items-center justify-center">
                    <Clock className="w-4 h-4 text-[var(--color-brand-accent)]" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[var(--color-brand-text)]">
                    ساعات العمل
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {location.openLabel}
                </span>
              </div>

              <ul className="mt-4 space-y-2 flex-1">
                {location.hours.map((row) => {
                  const isToday = row.day === todayName;
                  return (
                    <li
                      key={row.day}
                      className={`flex items-center justify-between text-sm px-3 py-2 rounded-xl transition-colors ${
                        isToday
                          ? 'bg-[var(--color-brand-primary)]/7 font-bold text-[var(--color-brand-primary)]'
                          : 'text-[var(--color-brand-text-muted)]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-brand-primary)] text-white">
                            اليوم
                          </span>
                        )}
                      </span>
                      <span className={isToday ? 'text-[var(--color-brand-text)]' : ''}>
                        {row.isClosed ? 'مغلق' : row.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 pt-4 border-t border-[var(--color-brand-border)] space-y-2.5 text-xs text-[var(--color-brand-text-muted)]">
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-[var(--color-brand-accent)] shrink-0" />
                  <span>{location.parkingNote}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[var(--color-brand-accent)] shrink-0" />
                  <span>{location.serviceRadius}</span>
                </div>
                <a
                  href={`tel:${contact.displayPhone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-2 text-[var(--color-brand-text)] font-semibold hover:text-[var(--color-brand-primary)]"
                >
                  <Phone className="w-4 h-4 text-[var(--color-brand-primary)] shrink-0" />
                  <span dir="ltr">{contact.displayPhone}</span>
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={buildQuickBookingUrl(
                    `السلام عليكم ${brand.name}، أرغب في حجز استشارة أسنان اليوم.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 h-11 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-xs font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  احجز استشارتك الآن
                </a>
                <a
                  href={location.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 h-11 rounded-full border border-[var(--color-brand-border)] hover:bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-text)] text-xs font-bold transition-colors"
                >
                  خرائط جوجل
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
