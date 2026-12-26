import { useMemo, useState } from 'react';
import { Search, X, Plus, Minus, Clock, SlidersHorizontal } from 'lucide-react';
import { formatPrice, siteConfig, type CatalogItem } from '../config/siteConfig';

interface MenuCatalogProps {
  onSelectItem: (item: CatalogItem) => void;
  onQuickAdd: (item: CatalogItem) => void;
  onQuickDecrement: (itemId: string) => void;
  getItemQuantity: (itemId: string) => number;
}

export function MenuCatalog({
  onSelectItem,
  onQuickAdd,
  onQuickDecrement,
  getItemQuantity,
}: MenuCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    siteConfig.items.forEach((item) => {
      item.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag);
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return siteConfig.items.filter((item) => {
      const matchCat = activeCategory === 'all' || item.categoryId === activeCategory;
      const matchTag = !activeTag || item.tags.includes(activeTag);
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchTag && matchSearch;
    });
  }, [activeCategory, activeTag, searchQuery]);

  const activeCategoryObj = siteConfig.categories.find((c) => c.id === activeCategory);

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveTag(null);
    setSearchQuery('');
  };

  return (
    <section
      id="menu"
      className="py-14 sm:py-20 bg-[var(--color-brand-surface-alt)]/70 border-y border-[var(--color-brand-border)] scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-bold text-[var(--color-brand-accent)] mb-2">
              دليل الخدمات التفاعلي
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-brand-text)]">
              اختر الخدمة واحجز استشارتك بسهولة
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-brand-text-muted)]">
              اضغط على أي خدمة لمعرفة التفاصيل والباقات المقترحة، ثم أرسل طلب حجز الاستشارة مباشرة عبر الواتساب.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-brand-text-muted)]" />
            <input
              type="text"
              role="searchbox"
              inputMode="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن هوليود سمايل، زراعة، تقويم..."
              aria-label="ابحث في الخدمات"
              className="w-full h-11 pr-10 pl-9 rounded-full bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] text-sm text-[var(--color-brand-text)] placeholder:text-[var(--color-brand-text-muted)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:border-[var(--color-brand-primary)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--color-brand-text-muted)] hover:bg-[var(--color-brand-surface-alt)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="أقسام الخدمات"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2"
        >
          {siteConfig.categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === 'all'
                ? siteConfig.items.length
                : siteConfig.items.filter((i) => i.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] border-[var(--color-brand-primary)] shadow-sm'
                    : 'bg-[var(--color-brand-surface)] text-[var(--color-brand-text)] border-[var(--color-brand-border)] hover:border-[var(--color-brand-primary)]/40'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-text-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dietary / Filter Chips */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-brand-text-muted)] shrink-0 ml-1">
            <SlidersHorizontal className="w-3 h-3" />
            تصفية:
          </span>
          {availableTags.map((tag) => {
            const selected = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(selected ? null : tag)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[var(--color-brand-accent)] text-white border-[var(--color-brand-accent)]'
                    : 'bg-transparent text-[var(--color-brand-text-muted)] border-[var(--color-brand-border)] hover:bg-[var(--color-brand-surface)]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Active Category Subhead */}
        <div className="mt-6 mb-5 flex items-center justify-between gap-2">
          <p className="text-xs sm:text-sm text-[var(--color-brand-text-muted)]">
            عرض <strong className="text-[var(--color-brand-text)]">{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'خدمة' : 'خدمات'}
            {activeCategoryObj && activeCategory !== 'all' ? ` · ${activeCategoryObj.description}` : ''}
          </p>
          {(activeCategory !== 'all' || activeTag || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[var(--color-brand-accent)] hover:underline cursor-pointer shrink-0"
            >
              إعادة تعيين الفلاتر
            </button>
          )}
        </div>

        {/* Catalog Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] p-10 text-center">
            <p className="font-display text-xl font-bold text-[var(--color-brand-text)]">
              لا توجد خدمات مطابقة لبحثك
            </p>
            <p className="text-sm text-[var(--color-brand-text-muted)] mt-1">
              جرّب مسح نص البحث أو اختيار قسم آخر.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center justify-center h-10 px-5 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] text-sm font-semibold cursor-pointer"
            >
              عرض جميع الخدمات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);
              const hasOptions = Boolean(item.optionGroups && item.optionGroups.length > 0);
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="group bg-[var(--color-brand-surface)] rounded-2xl border border-[var(--color-brand-border)] hover:border-[var(--color-brand-primary)]/40 hover:shadow-md transition-all p-3 sm:p-3.5 flex flex-row md:flex-col gap-3.5 cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-full md:h-auto md:aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-brand-surface-alt)] shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.badge && (
                      <span className="hidden md:inline-block absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[var(--color-brand-surface)]/95 text-[10px] font-bold text-[var(--color-brand-primary)] shadow-xs">
                        {item.badge}
                      </span>
                    )}
                    {qty > 0 && (
                      <span className="md:hidden absolute top-1.5 left-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[var(--color-brand-accent)] text-white text-[11px] font-bold flex items-center justify-center shadow">
                        {qty}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col min-w-0 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        {item.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-text-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--color-brand-text)] leading-snug group-hover:text-[var(--color-brand-primary)] transition-colors line-clamp-1">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs sm:text-sm text-[var(--color-brand-text-muted)] leading-relaxed line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>

                    {/* Price + Action Row */}
                    <div className="mt-3 pt-2.5 border-t border-[var(--color-brand-border)]/60 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-extrabold text-[var(--color-brand-primary)]">
                            {formatPrice(item.price)}
                          </span>
                          {item.compareAtPrice && (
                            <span className="text-[11px] line-through text-[var(--color-brand-text-muted)]">
                              {formatPrice(item.compareAtPrice)}
                            </span>
                          )}
                        </div>
                        {item.prepTime && (
                          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[var(--color-brand-text-muted)]">
                            <Clock className="w-3 h-3" />
                            {item.prepTime}
                          </span>
                        )}
                      </div>

                      {qty > 0 && !hasOptions ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] p-0.5"
                        >
                          <button
                            type="button"
                            onClick={() => onQuickDecrement(item.id)}
                            aria-label={`إنقاص ${item.name}`}
                            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold min-w-[18px] text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            aria-label={`إضافة المزيد من ${item.name}`}
                            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (hasOptions) {
                              onSelectItem(item);
                            } else {
                              onQuickAdd(item);
                            }
                          }}
                          className={`inline-flex items-center gap-1 h-9 px-3.5 rounded-full text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                            qty > 0
                              ? 'bg-[var(--color-brand-accent)] text-white hover:opacity-95'
                              : 'bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary-fg)]'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{qty > 0 ? `${qty} مختارة` : hasOptions ? 'الباقات' : 'أضف'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
