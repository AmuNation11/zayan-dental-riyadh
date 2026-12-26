import { Plus, Sparkles, Clock } from 'lucide-react';
import { formatPrice, siteConfig, type CatalogItem } from '../config/siteConfig';

interface FeaturedSectionProps {
  onSelectItem: (item: CatalogItem) => void;
  onQuickAdd: (item: CatalogItem) => void;
}

export function FeaturedSection({ onSelectItem, onQuickAdd }: FeaturedSectionProps) {
  const featuredItems = siteConfig.items.filter((item) => item.featured);

  if (featuredItems.length === 0) return null;

  return (
    <section id="featured" className="py-12 sm:py-16 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-9">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-brand-accent)] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              الخدمات الأكثر طلباً
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-brand-text)]">
              أبرز خدمات تجميل وعلاج الأسنان
            </h2>
          </div>
          <a
            href="#menu"
            className="text-sm font-bold text-[var(--color-brand-primary)] hover:text-[var(--color-brand-accent)] transition-colors self-start sm:self-auto"
          >
            عرض جميع الخدمات ({siteConfig.items.length}) ←
          </a>
        </div>

        {/* Horizontal snap rail on mobile, balanced 3-col grid on md+ */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group snap-start shrink-0 w-[82vw] max-w-[340px] md:w-auto md:max-w-none bg-[var(--color-brand-surface)] rounded-[24px] border border-[var(--color-brand-border)] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-brand-surface-alt)]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[var(--color-brand-surface)]/95 backdrop-blur-sm text-[11px] font-bold text-[var(--color-brand-primary)] shadow-sm">
                    {item.badge}
                  </span>
                )}
                {item.compareAtPrice && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--color-brand-accent)] text-white text-[11px] font-bold shadow-sm">
                    وفّر {formatPrice(item.compareAtPrice - item.price)}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[var(--color-brand-text)] leading-snug group-hover:text-[var(--color-brand-primary)] transition-colors">
                    {item.name}
                  </h3>
                </div>

                <p className="mt-2 text-sm text-[var(--color-brand-text-muted)] leading-relaxed line-clamp-2 flex-1">
                  {item.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-[var(--color-brand-border)]/70 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-[var(--color-brand-primary)]">
                        {formatPrice(item.price)}
                      </span>
                      {item.compareAtPrice && (
                        <span className="text-xs line-through text-[var(--color-brand-text-muted)]">
                          {formatPrice(item.compareAtPrice)}
                        </span>
                      )}
                    </div>
                    {item.prepTime && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-brand-text-muted)] mt-0.5">
                        <Clock className="w-3 h-3" />
                        {item.prepTime}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (item.optionGroups && item.optionGroups.length > 0) {
                        onSelectItem(item);
                      } else {
                        onQuickAdd(item);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5 text-[var(--color-brand-accent)]" />
                    {item.optionGroups && item.optionGroups.length > 0 ? 'تخصيص' : 'أضف'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
