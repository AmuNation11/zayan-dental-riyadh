import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildQuickBookingUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ReviewsSection() {
  const { reviewsSection } = siteConfig;

  return (
    <section id="reviews" className="py-16 sm:py-22 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div className="max-w-xl">
            <p className="text-xs font-bold text-[var(--color-brand-accent)] mb-2">
              {reviewsSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-brand-text)]">
              {reviewsSection.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--color-brand-text-muted)]">
              {reviewsSection.subtitle}
            </p>
          </div>

          {/* Rating Summary Pill */}
          <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] shadow-xs self-start md:self-auto shrink-0">
            <div className="font-display text-4xl font-extrabold text-[var(--color-brand-primary)] leading-none">
              {reviewsSection.averageRating}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs font-medium text-[var(--color-brand-text-muted)] mt-1">
                بناءً على {reviewsSection.totalReviews} تقييم موثق
              </p>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2">
          {reviewsSection.items.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[84vw] max-w-[360px] md:w-auto md:max-w-none bg-[var(--color-brand-surface)] rounded-[24px] border border-[var(--color-brand-border)] p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[var(--color-brand-accent)]/35" />
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-brand-text)]">
                  «{review.text}»
                </p>

                {review.orderedItem && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-primary)]">
                    الطلب: {review.orderedItem}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--color-brand-border)]/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-accent)] text-xs font-bold flex items-center justify-center shrink-0">
                    {review.avatarInitials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-[var(--color-brand-text)] truncate">
                        {review.author}
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-xs text-[var(--color-brand-text-muted)] truncate">
                      {review.role} · {review.date}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[var(--color-brand-text-muted)] shrink-0">
                  {review.platform}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* High-converting Mid-page CTA Strip */}
        <div className="mt-12 rounded-[28px] bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -bottom-16 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'var(--color-brand-accent)' }}
          />
          <div className="relative max-w-xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              مستعد لابتسامة أكثر إشراقاً في {siteConfig.location.city}؟ احجز استشارتك الآن.
            </h3>
            <p className="mt-2 text-sm sm:text-base opacity-85">
              تواصل مباشرة مع فريق تنسيق المواعيد عبر الواتساب للحصول على استشارة وتقييم طبي شامل.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={buildQuickBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-sm font-bold shadow-md transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {reviewsSection.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
