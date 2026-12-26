import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { formatPrice, siteConfig } from '../config/siteConfig';
import { buildOrderWhatsAppUrl, type CartEntry } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrderDrawerProps {
  open: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveEntry: (key: string) => void;
  onClearCart: () => void;
}

export function OrderDrawer({
  open,
  entries,
  onClose,
  onUpdateQuantity,
  onRemoveEntry,
  onClearCart,
}: OrderDrawerProps) {
  const [mode, setMode] = useState<'زيارة العيادة' | 'استشارة عبر الواتساب' | 'متابعة علاجية'>(
    siteConfig.contact.orderModes[0] ?? 'زيارة العيادة'
  );
  const [customerName, setCustomerName] = useState('');
  const [detail, setDetail] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = entries.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  const checkoutUrl = buildOrderWhatsAppUrl({
    entries,
    mode,
    customerName,
    detail,
    notes,
  });

  const detailPlaceholder =
    mode === 'استشارة عبر الواتساب'
      ? 'الوقت المناسب للتواصل معك'
      : 'اليوم والوقت المفضل للموعد (مثال: الإثنين 6:00 مساءً)';

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="سلة الطلبات"
    >
      <div
        className="w-full max-w-md h-full bg-[var(--color-brand-surface)] shadow-2xl flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--color-brand-border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[var(--color-brand-primary)]" />
            <h2 className="font-display text-xl font-bold text-[var(--color-brand-text)]">
              قائمة الاستشارة
            </h2>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[var(--color-brand-surface-alt)] text-xs font-bold text-[var(--color-brand-primary)]">
                {totalItems}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-semibold text-[var(--color-brand-text-muted)] hover:text-red-600 px-2 py-1 rounded-lg cursor-pointer"
              >
                مسح الكل
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق سلة الطلب"
              className="w-9 h-9 rounded-full hover:bg-[var(--color-brand-surface-alt)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {entries.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[var(--color-brand-surface-alt)] text-[var(--color-brand-primary)] flex items-center justify-center mb-4">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[var(--color-brand-text)]">
              لم تختر أي خدمة بعد
            </h3>
            <p className="mt-2 text-sm text-[var(--color-brand-text-muted)] max-w-xs">
              تصفح خدمات العيادة وأضف الخدمات المطلوبة لتأكيد استشارتك فوراً عبر الواتساب.
            </p>
            <a
              href="#menu"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center h-11 px-6 rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-primary-fg)] text-sm font-bold"
            >
              تصفح الخدمات
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {/* Items */}
              <div className="space-y-3">
                {entries.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex gap-3 p-3 rounded-2xl border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)]/60"
                  >
                    <img
                      src={entry.item.image}
                      alt={entry.item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[var(--color-brand-surface-alt)]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[var(--color-brand-text)] leading-snug">
                          {entry.item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(entry.key)}
                          aria-label={`حذف ${entry.item.name}`}
                          className="text-[var(--color-brand-text-muted)] hover:text-red-600 p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {entry.selectedOptions.length > 0 && (
                        <p className="text-[11px] text-[var(--color-brand-text-muted)] mt-0.5">
                          {entry.selectedOptions.map((o) => o.label).join(' · ')}
                        </p>
                      )}
                      {entry.note && (
                        <p className="text-[11px] italic text-[var(--color-brand-accent)] mt-0.5">
                          «{entry.note}»
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[var(--color-brand-primary)]">
                          {formatPrice(entry.unitPrice * entry.quantity)}
                        </span>
                        <div className="inline-flex items-center gap-1 rounded-full bg-[var(--color-brand-surface)] border border-[var(--color-brand-border)] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.key, -1)}
                            aria-label="إنقاص الكمية"
                            className="w-7 h-7 rounded-full hover:bg-[var(--color-brand-surface-alt)] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold min-w-[18px] text-center">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.key, 1)}
                            aria-label="زيادة الكمية"
                            className="w-7 h-7 rounded-full hover:bg-[var(--color-brand-surface-alt)] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment Mode */}
              <div className="pt-4 border-t border-[var(--color-brand-border)] space-y-3">
                <p className="text-xs font-bold text-[var(--color-brand-text-muted)]">
                  نوع الموعد
                </p>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[var(--color-brand-surface-alt)]">
                  {siteConfig.contact.orderModes.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMode(opt)}
                      className={`h-9 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        mode === opt
                          ? 'bg-[var(--color-brand-surface)] text-[var(--color-brand-primary)] shadow-xs'
                          : 'text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-text)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="الاسم الكريم"
                    className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:border-[var(--color-brand-primary)]"
                  />
                  <input
                    type="text"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={detailPlaceholder}
                    className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:border-[var(--color-brand-primary)]"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ملاحظات طبية أو استفسار للطبيب (اختياري)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:border-[var(--color-brand-primary)]"
                  />
                </div>
              </div>
            </div>

            {/* Footer Checkout CTA */}
            <div className="p-5 border-t border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-brand-text-muted)] font-medium">
                  التكلفة التقديرية المبدئية
                </span>
                <span className="text-xl font-extrabold text-[var(--color-brand-primary)]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 h-13 rounded-full bg-[var(--color-brand-whatsapp)] hover:bg-[var(--color-brand-whatsapp-hover)] text-white text-sm sm:text-base font-bold shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                احجز استشارتك الآن عبر الواتساب
              </a>
              <p className="text-[11px] text-center text-[var(--color-brand-text-muted)]">
                تتوفر خيارات الدفع المرن وتأكيد المواعيد مباشرة من فريق الاستقبال.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
