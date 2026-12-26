# Solstice Table — Mobile-First Landing Page & Digital Catalog

A modern, high-converting React + Tailwind CSS landing page and interactive digital menu/service catalog with one-tap WhatsApp ordering and reservations.

## Rebrand in One File

Open **`src/config/siteConfig.ts`** to customize everything without touching components:

- **`brand`**: Brand name, monogram, tagline, currency symbol, announcement bar
- **`theme`**: Complete color palette (`primary`, `accent`, `background`, `surface`, `text`, `whatsapp`) injected automatically as CSS variables at runtime — includes 5 copy-paste presets (Botanical Bistro, Velvet Espresso Café, Coastal Med Kitchen, Boutique Wellness Spa, Modern Studio)
- **`contact`**: WhatsApp number (`whatsappNumber` in digits only), phone, email, Instagram, booking message, order modes (`Pickup`, `Delivery`, `Dine-In`)
- **`hero`**: Headline, copy, CTAs, hero photo, stats, trust strip
- **`categories` & `items`**: Digital menu/service catalog items, prices, tags, badges, prep times, and customizable option groups
- **`reviewsSection`**: Rating summary and verified customer review cards
- **`location`**: Street address, landmark, parking note, map link, and opening hours (today is highlighted automatically)

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell if script execution is restricted, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production Build

```bash
npm run build
npm run preview
```
