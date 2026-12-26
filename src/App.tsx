import { useEffect, useMemo, useState } from 'react';
import { type CatalogItem } from './config/siteConfig';
import { applyBrandTheme } from './utils/theme';
import { type CartEntry, type SelectedOption } from './utils/whatsapp';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuCatalog } from './components/MenuCatalog';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { OrderDrawer } from './components/OrderDrawer';
import { StickyWhatsAppBar } from './components/StickyWhatsAppBar';

function makeCartKey(itemId: string, selectedOptions: SelectedOption[], note: string): string {
  const optKey = selectedOptions
    .map((o) => `${o.groupTitle}:${o.label}`)
    .sort()
    .join('|');
  return `${itemId}__${optKey}__${note.trim().toLowerCase()}`;
}

export function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [activeItem, setActiveItem] = useState<CatalogItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    applyBrandTheme();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const addToCart = (
    item: CatalogItem,
    quantity: number,
    selectedOptions: SelectedOption[],
    note: string
  ) => {
    const extra = selectedOptions.reduce((sum, opt) => sum + opt.priceDelta, 0);
    const unitPrice = item.price + extra;
    const key = makeCartKey(item.id, selectedOptions, note);

    setCart((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + quantity } : e
        );
      }
      return [...prev, { key, item, quantity, selectedOptions, note, unitPrice }];
    });

    showToast(`تمت إضافة ${item.name}`);
  };

  const quickAdd = (item: CatalogItem) => {
    addToCart(item, 1, [], '');
  };

  const quickDecrement = (itemId: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((e) => e.item.id === itemId);
      if (idx === -1) return prev;
      const target = prev[idx];
      if (target.quantity <= 1) {
        return prev.filter((_, i) => i !== idx);
      }
      return prev.map((e, i) => (i === idx ? { ...e, quantity: e.quantity - 1 } : e));
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const removeEntry = (key: string) => {
    setCart((prev) => prev.filter((e) => e.key !== key));
  };

  const clearCart = () => setCart([]);

  const getItemQuantity = (itemId: string) =>
    cart.filter((e) => e.item.id === itemId).reduce((sum, e) => sum + e.quantity, 0);

  const { cartCount, cartTotal } = useMemo(() => {
    return cart.reduce(
      (acc, entry) => {
        acc.cartCount += entry.quantity;
        acc.cartTotal += entry.unitPrice * entry.quantity;
        return acc;
      },
      { cartCount: 0, cartTotal: 0 }
    );
  }, [cart]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-brand-bg)] text-[var(--color-brand-text)]">
      <Navbar cartCount={cartCount} onOpenCart={() => setDrawerOpen(true)} />

      <main className="flex-1">
        <Hero />
        <FeaturedSection onSelectItem={setActiveItem} onQuickAdd={quickAdd} />
        <MenuCatalog
          onSelectItem={setActiveItem}
          onQuickAdd={quickAdd}
          onQuickDecrement={quickDecrement}
          getItemQuantity={getItemQuantity}
        />
        <ReviewsSection />
        <LocationSection />
      </main>

      <Footer />

      <StickyWhatsAppBar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setDrawerOpen(true)}
      />

      <ItemDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onAddToCart={addToCart}
      />

      <OrderDrawer
        open={drawerOpen}
        entries={cart}
        onClose={() => setDrawerOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveEntry={removeEntry}
        onClearCart={clearCart}
      />

      {/* Lightweight Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-[var(--color-brand-text)] text-white text-xs font-semibold shadow-lg animate-fade-in whitespace-nowrap pointer-events-none"
        >
          ✓ {toast}
        </div>
      )}
    </div>
  );
}

export default App;
