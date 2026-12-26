import { ArrowDownLeft, Star, Clock, Flame, Sparkles, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const iconMap = {
  flame: Flame,
  clock: Clock,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function Hero() {
  const { hero, trustStrip, location } = siteConfig;

  return (
    <section id="top" className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-45 blur-3xl"
        style={{ background: 'var(--color-brand-accent-soft)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] text-xs font-semibold text-[var(--color-brand-primary)] mb-5 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>{location.openLabel}</span>
              <span className="text-[var(--color-brand-border)]">•</span>
              <span className="text-[var(--color-brand-text-muted)] font-medium">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.18] tracking-tight text-[var(--color-brand-text)]">
              {hero.headline}{' '}
              <span className="text-[var(--color-brand-primary)] relative inline-block">
                {hero.highlightedWord}
                <span
                  aria-hidden="true"
                  className="block h-1.5 w-full rounded-full bg-[var(--color-brand-accent)]/40 -mt-1.5"
                />
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[var(--color-brand-text-muted)] max-w-xl">
              {hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 h-13 px-7 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-sm sm:text-base font-bold shadow-sm hover:shadow-md transition-all"
              >
                {hero.primaryCta}
                <ArrowDownLeft className="w-4 h-4 text-[var(--color-brand-accent)]" />
              </a>

              <a
                href={buildQuickBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-13 px-6 rounded-full bg-[var(--color-brand-surface)] hover:bg-[var(--color-brand-surface-alt)] border border-[var(--color-brand-border)] text-[var(--color-brand-text)] text-sm sm:text-base font-bold transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-[var(--color-brand-whatsapp)]" />
                {hero.secondaryCta}
              </a>
            </div>

            {/* Social Proof & Micro Stats */}
            <div className="mt-8 pt-6 border-t border-[var(--color-brand-border)] grid grid-cols-3 gap-4 max-w-md">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[var(--color-brand-primary)]">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-[var(--color-brand-text-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4] rounded-[28px] overflow-hidden border border-[var(--color-brand-border)] shadow-xl bg-[var(--color-brand-surface-alt)]">
                <img
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                {/* Top-left Rating Pill */}
                <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-brand-surface)]/95 backdrop-blur-md shadow-md border border-white/60">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-[var(--color-brand-text)]">
                    {hero.ratingScore}
                  </span>
                  <span className="text-[11px] text-[var(--color-brand-text-muted)]">
                    ({hero.ratingCount})
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-3.5 right-3.5 left-3.5 sm:bottom-5 sm:right-5 sm:left-auto sm:max-w-sm p-3.5 rounded-2xl bg-[var(--color-brand-surface)]/95 backdrop-blur-md border border-white/60 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-accent-soft)] text-[var(--color-brand-accent)] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--color-brand-text)] leading-tight">
                      {hero.floatingCardTitle}
                    </p>
                    <p className="text-[11px] text-[var(--color-brand-text-muted)] leading-snug mt-0.5">
                      {hero.floatingCardSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Props / Trust Strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {trustStrip.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)]"
              >
                <span className="w-9 h-9 rounded-xl bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-primary)] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[var(--color-brand-accent)]" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xs sm:text-sm font-bold text-[var(--color-brand-text)] leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-[var(--color-brand-text-muted)] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
