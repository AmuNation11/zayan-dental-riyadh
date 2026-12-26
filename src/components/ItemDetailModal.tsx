import { useEffect, useMemo, useState } from 'react';
import { X, Plus, Minus, Clock, Flame, Check } from 'lucide-react';
import { formatPrice, type CatalogItem } from '../config/siteConfig';
import { buildWhatsAppUrl, type SelectedOption } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ItemDetailModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onAddToCart: (item: CatalogItem, quantity: number, selectedOptions: SelectedOption[], note: string) => void;
}

export function ItemDetailModal({ item, onClose, onAddToCart }: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    setNote('');
    const initial: Record<string, string[]> = {};
    item.optionGroups?.forEach((group) => {
      if (group.required && group.options.length > 0) {
        initial[group.id] = [group.options[0].id];
      } else {
        initial[group.id] = [];
      }
    });
    setSelectedMap(initial);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  const selectedOptions = useMemo<SelectedOption[]>(() => {
    if (!item?.optionGroups) return [];
    const list: SelectedOption[] = [];
    item.optionGroups.forEach((group) => {
      const chosenIds = selectedMap[group.id] ?? [];
      group.options.forEach((opt) => {
        if (chosenIds.includes(opt.id)) {
          list.push({
            groupTitle: group.title,
            label: opt.label,
            priceDelta: opt.priceDelta,
          });
        }
      });
    });
    return list;
  }, [item, selectedMap]);

  if (!item) return null;

  const extraSum = selectedOptions.reduce((sum, opt) => sum + opt.priceDelta, 0);
  const unitPrice = item.price + extraSum;
  const lineTotal = unitPrice * quantity;

  const toggleOption = (groupId: string, optionId: string, multiSelect?: boolean) => {
    setSelectedMap((prev) => {
      const current = prev[groupId] ?? [];
      if (multiSelect) {
        return {
          ...prev,
          [groupId]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }
      return {
        ...prev,
        [groupId]: [optionId],
      };
    });
  };

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedOptions, note);
    onClose();
  };

  const instantWaMessage = [
    `السلام عليكم، أرغب في حجز استشارة للخدمة: ${item.name} (${formatPrice(lineTotal)})`,
    selectedOptions.length > 0 ? `الباقة/الخيارات: ${selectedOptions.map((o) => o.label).join('، ')}` : '',
    note.trim() ? `ملاحظة: ${note.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] bg-[var(--color-brand-surface)] rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl flex flex-col animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Header */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] shrink-0 bg-[var(--color-brand-surface-alt)]">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل الخدمة"
            className="absolute top-3.5 left-3.5 w-9 h-9 rounded-full bg-white/95 text-[var(--color-brand-text)] shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          {item.badge && (
            <span className="absolute bottom-3 right-4 px-3 py-1 rounded-full bg-[var(--color-brand-surface)]/95 text-xs font-bold text-[var(--color-brand-primary)] shadow">
              {item.badge}
            </span>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-5 flex-1">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h2
                id="item-modal-title"
                className="font-display text-2xl font-bold text-[var(--color-brand-text)] leading-tight"
              >
                {item.name}
              </h2>
              <span className="text-xl font-extrabold text-[var(--color-brand-primary)] shrink-0">
                {formatPrice(item.price)}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--color-brand-text-muted)]">
              {item.prepTime && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.prepTime}
                </span>
              )}
              {item.caloriesOrDuration && (
                <span className="inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  {item.caloriesOrDuration}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-brand-text-muted)]">
              {item.description}
            </p>
          </div>

          {/* Option Groups */}
          {item.optionGroups?.map((group) => (
            <div key={group.id} className="pt-4 border-t border-[var(--color-brand-border)]">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-bold text-[var(--color-brand-text)]">{group.title}</h3>
                <span className="text-[11px] font-semibold text-[var(--color-brand-text-muted)]">
                  {group.required ? 'مطلوب' : group.multiSelect ? 'اختياري · متعدد' : 'اختياري'}
                </span>
              </div>
              <div className="space-y-2">
                {group.options.map((opt) => {
                  const active = (selectedMap[group.id] ?? []).includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleOption(group.id, opt.id, group.multiSelect)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-right transition-all cursor-pointer ${
                        active
                          ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)]/5'
                          : 'border-[var(--color-brand-border)] hover:bg-[var(--color-brand-surface-alt)]/70'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`w-5 h-5 flex items-center justify-center border transition-colors ${
                            group.multiSelect ? 'rounded-md' : 'rounded-full'
                          } ${
                            active
                              ? 'bg-[var(--color-brand-primary)] border-[var(--color-brand-primary)] text-white'
                              : 'border-[var(--color-brand-border)] bg-white'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                        <span className="text-sm font-medium text-[var(--color-brand-text)]">
                          {opt.label}
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-brand-text-muted)]">
                        {opt.priceDelta > 0
                          ? `+${formatPrice(opt.priceDelta)}`
                          : opt.priceDelta < 0
                            ? formatPrice(opt.priceDelta)
                            : 'مشمول'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Kitchen Note */}
          <div className="pt-4 border-t border-[var(--color-brand-border)]">
            <label
              htmlFor="item-special-note"
              className="block text-sm font-bold text-[var(--color-brand-text)] mb-1.5"
            >
              ملاحظات إضافية للطبيب
            </label>
            <input
              id="item-special-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="الوقت المفضل، حساسية أو استفسار خاص..."
              className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] text-sm text-[var(--color-brand-text)] placeholder:text-[var(--color-brand-text-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:border-[var(--color-brand-primary)]"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="p-4 sm:p-5 border-t border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] h-12 px-1 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="إنقاص الكمية"
                className="w-9 h-9 rounded-full hover:bg-[var(--color-brand-surface-alt)] flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[26px] text-center text-sm font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="زيادة الكمية"
                className="w-9 h-9 rounded-full hover:bg-[var(--color-brand-surface-alt)] flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-12 px-5 rounded-full bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-hover)] text-[var(--color-brand-primary-fg)] text-sm font-bold transition-colors cursor-pointer"
            >
              أضف للاستشارة · {formatPrice(lineTotal)}
            </button>
          </div>

          <a
            href={buildWhatsAppUrl(instantWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-full text-xs font-semibold text-[var(--color-brand-whatsapp)] hover:bg-emerald-50 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            احجز استشارتك الآن عبر الواتساب
          </a>
        </div>
      </div>
    </div>
  );
}
