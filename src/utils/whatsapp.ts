import { formatPrice, siteConfig, type CatalogItem } from '../config/siteConfig';

export interface SelectedOption {
  groupTitle: string;
  label: string;
  priceDelta: number;
}

export interface CartEntry {
  key: string;
  item: CatalogItem;
  quantity: number;
  selectedOptions: SelectedOption[];
  note?: string;
  unitPrice: number;
}

export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function buildQuickBookingUrl(customText?: string): string {
  return buildWhatsAppUrl(customText ?? siteConfig.contact.defaultBookingMessage);
}

export function buildOrderWhatsAppUrl(params: {
  entries: CartEntry[];
  mode: 'زيارة العيادة' | 'استشارة عبر الواتساب' | 'متابعة علاجية';
  customerName: string;
  detail: string;
  notes: string;
}): string {
  const { entries, mode, customerName, detail, notes } = params;
  const lines: string[] = [];

  lines.push(`*${siteConfig.contact.orderHeading}*`);
  lines.push(`نوع الموعد: ${mode}`);
  if (customerName.trim()) lines.push(`الاسم: ${customerName.trim()}`);
  if (detail.trim()) {
    const label =
      mode === 'استشارة عبر الواتساب'
        ? 'الوقت المناسب للتواصل'
        : 'اليوم والوقت المفضل للموعد';
    lines.push(`${label}: ${detail.trim()}`);
  }
  lines.push('');
  lines.push('*الخدمات المختارة:*');

  let subtotal = 0;
  entries.forEach((entry) => {
    const lineTotal = entry.unitPrice * entry.quantity;
    subtotal += lineTotal;
    lines.push(`• ${entry.quantity}× ${entry.item.name} — ${formatPrice(lineTotal)}`);
    if (entry.selectedOptions.length > 0) {
      lines.push(`   _${entry.selectedOptions.map((o) => o.label).join('، ')}_`);
    }
    if (entry.note?.trim()) {
      lines.push(`   ملاحظة: "${entry.note.trim()}"`);
    }
  });

  lines.push('');
  lines.push(`*التكلفة التقديرية المبدئية: ${formatPrice(subtotal)}*`);
  if (notes.trim()) {
    lines.push(`ملاحظات إضافية: ${notes.trim()}`);
  }
  lines.push('');
  lines.push('يرجى تأكيد الموعد المتاح. شكراً لكم!');

  return buildWhatsAppUrl(lines.join('\n'));
}
