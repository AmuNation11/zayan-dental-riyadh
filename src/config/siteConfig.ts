import rawConfig from '../config.json';

/**
 * ============================================================================
 *  DYNAMIC CLINIC CONFIG LOADER — reads all clinic-specific fields from:
 *    src/config.json
 * ============================================================================
 */

export interface ClinicJsonConfig {
  slug: string;
  name: string;
  englishName?: string;
  city: string;
  address: string;
  phone: string;
  rating: string;
  reviews: string;
  currency?: string;
  primaryColor?: string;
  accentColor?: string;
  category?: string;
}

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
}

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ItemOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  multiSelect?: boolean;
  options: ItemOption[];
}

export interface CatalogItem {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  image: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'Vezeeta' | 'Direct';
  avatarInitials: string;
}

export interface BusinessHour {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    englishName: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    monogram: string;
    currencySymbol: string;
    currencyPosition: 'prefix' | 'suffix';
    announcement: string;
    isAnnouncementEnabled: boolean;
  };
  theme: ThemeConfig;
  contact: {
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'زيارة العيادة' | 'استشارة عبر الواتساب' | 'متابعة علاجية'>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightedWord: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    ratingScore: string;
    ratingCount: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  trustStrip: Array<{ title: string; subtitle: string; icon: 'flame' | 'clock' | 'sparkles' | 'shield' }>;
  categories: Category[];
  items: CatalogItem[];
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    averageRating: string;
    totalReviews: string;
    ctaLabel: string;
    items: Review[];
  };
  location: {
    eyebrow: string;
    title: string;
    city: string;
    addressLine1: string;
    addressLine2: string;
    neighborhood: string;
    landmark: string;
    parkingNote: string;
    mapQueryUrl: string;
    coordinatesLabel: string;
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
    hours: BusinessHour[];
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

function normalizeHex(hex: string | undefined, fallback: string): string {
  const clean = (hex || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(clean) ? clean : fallback;
}

function mixHex(hex: string, target: [number, number, number], ratio: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mix = (a: number, c: number) =>
    Math.max(0, Math.min(255, Math.round(a * (1 - ratio) + c * ratio)))
      .toString(16)
      .padStart(2, '0');
  return `#${mix(r, target[0])}${mix(g, target[1])}${mix(b, target[2])}`;
}

function getMonogram(name: string, englishName?: string): string {
  if (englishName && englishName.trim()) {
    const words = englishName.trim().split(/\s+/);
    if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
    return englishName.trim().slice(0, 2).toUpperCase();
  }
  return name.trim().slice(0, 1) || 'ع';
}

const cfg: ClinicJsonConfig = rawConfig as ClinicJsonConfig;
const primary = normalizeHex(cfg.primaryColor, '#0D4F4F');
const accent = normalizeHex(cfg.accentColor, '#C5A059');
const whatsappDigits = cfg.phone.replace(/[^\d]/g, '');
const slugClean = (cfg.slug || 'clinic').replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'clinic';
const city = cfg.city || 'الرياض';
const address = cfg.address || city;
const brandName = cfg.name;
const englishName = cfg.englishName || brandName;
const currency = cfg.currency || 'ر.س';

export const siteConfig: SiteConfig = {
  brand: {
    name: brandName,
    englishName,
    shortName: brandName,
    tagline: `طب وتجميل الأسنان · ${city}`,
    subTagline: 'هوليود سمايل، زراعة الأسنان، تقويم الأسنان وتبييض الأسنان بأحدث التقنيات.',
    monogram: getMonogram(brandName, cfg.englishName),
    currencySymbol: currency,
    currencyPosition: 'suffix',
    announcement: `عرض خاص في ${brandName}: فحص واستشارة تصميم الابتسامة عند الحجز عبر الواتساب`,
    isAnnouncementEnabled: true,
  },

  theme: {
    primary,
    primaryHover: mixHex(primary, [0, 0, 0], 0.25),
    primaryForeground: '#FFFFFF',
    accent,
    accentSoft: mixHex(accent, [255, 255, 255], 0.87),
    background: '#F6F9F9',
    surface: '#FFFFFF',
    surfaceAlt: '#EBF2F2',
    text: '#0F2424',
    textMuted: '#506666',
    border: '#D8E4E4',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: whatsappDigits,
    displayPhone: cfg.phone,
    email: `appointments@${slugClean}.sa`,
    instagramHandle: `@${slugClean.replace(/-/g, '.')}`,
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage: `السلام عليكم ${brandName}، أرغب في حجز استشارة أسنان.`,
    orderHeading: `طلب حجز استشارة — ${brandName} (${city})`,
    orderModes: ['زيارة العيادة', 'استشارة عبر الواتساب', 'متابعة علاجية'],
  },

  hero: {
    eyebrow: `${city} · السبت – الخميس: 10:00 صباحاً – 10:00 مساءً`,
    headline: 'ابتسامتك المتألقة،',
    highlightedWord: `بعناية طبية فاخرة في ${city}.`,
    description:
      'نجمع بين خبرة استشاريي طب وتجميل الأسنان وأحدث تقنيات التصميم الرقمي للابتسامة — هوليود سمايل، زراعة الأسنان، تقويم الأسنان وتبييض الأسنان براحة تامة.',
    primaryCta: 'استكشف خدماتنا',
    secondaryCta: 'احجز استشارتك الآن',
    heroImage: '/images/hero.jpg',
    heroImageAlt: `${brandName} — عيادة طب وتجميل الأسنان في ${city}`,
    ratingScore: cfg.rating || '4.9',
    ratingCount: `${cfg.reviews || '1,480'}+ تقييم`,
    floatingCardTitle: 'تصميم ابتسامة رقمي 3D',
    floatingCardSubtitle: 'معاينة النتيجة المتوقعة قبل بدء العلاج مع استشاريين معتمدين',
    stats: [
      { value: '15+', label: 'استشاري وأخصائي' },
      { value: '100%', label: 'تعقيم ومعايير عالمية' },
      { value: `${cfg.rating || '4.9'}★`, label: `تقييم المراجعين في ${city}` },
    ],
  },

  trustStrip: [
    {
      title: 'تقنيات رقمية حديثة',
      subtitle: 'ماسح ضوئي ثلاثي الأبعاد بدون ألم',
      icon: 'sparkles',
    },
    {
      title: 'أطباء واستشاريون',
      subtitle: 'خبرة متخصصة في تجميل الأسنان',
      icon: 'shield',
    },
    {
      title: 'حجز مواعيد فوري',
      subtitle: 'تأكيد مباشر عبر الواتساب',
      icon: 'clock',
    },
    {
      title: 'عناية فاخرة وخصوصية',
      subtitle: 'غرف علاج هادئة ومريحة',
      icon: 'flame',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'جميع الخدمات',
      description: 'كافة خدمات تجميل وعلاج الأسنان المتخصصة',
    },
    {
      id: 'cosmetic',
      label: 'تجميل الأسنان',
      description: 'هوليود سمايل، الفينيرز وتجميل اللثة',
    },
    {
      id: 'implants',
      label: 'زراعة الأسنان',
      description: 'زراعة سويسرية وألمانية فورية وتقليدية',
    },
    {
      id: 'ortho',
      label: 'تقويم الأسنان',
      description: 'التقويم الشفاف والمعدني للكبار والأطفال',
    },
    {
      id: 'whitening',
      label: 'التبييض والعناية',
      description: 'تبييض بالليزر، تنظيف عميق واستشارات شاملة',
    },
  ],

  items: [
    {
      id: 'hollywood-smile',
      name: 'هوليود سمايل',
      shortDescription: 'ابتسامة متناسقة وطبيعية بعدسات إيماكس السويسرية المصممة رقمياً لوجهك.',
      description:
        'جلسة تصميم ابتسامة رقمي ثلاثية الأبعاد (DSD) تتيح لك معاينة ابتسامتك قبل البدء، مع عدسات فينيرز إيماكس رقيقة للغاية تمنحك لوناً طبيعياً ومظهراً متناسقاً يدوم لسنوات طويلة.',
      price: 1200,
      compareAtPrice: 1500,
      categoryId: 'cosmetic',
      image: '/images/hollywood-smile.jpg',
      badge: 'الأكثر طلباً',
      featured: true,
      popular: true,
      tags: ['تجميل الأسنان', 'ضمان 10 سنوات'],
      prepTime: 'جلستان – 3 جلسات',
      caloriesOrDuration: 'سعر السن الواحد',
      optionGroups: [
        {
          id: 'package',
          title: 'الباقة المقترحة',
          required: true,
          options: [
            { id: 'single-tooth', label: 'عدسة واحدة (إيماكس سويسري)', priceDelta: 0 },
            { id: 'upper-arch', label: 'الفك العلوي (8 عدسات)', priceDelta: 7800 },
            { id: 'full-smile', label: 'الابتسامة الكاملة (16 عدسة)', priceDelta: 15200 },
          ],
        },
        {
          id: 'addons',
          title: 'خيارات إضافية',
          multiSelect: true,
          options: [
            { id: 'dsd-preview', label: 'تصميم ابتسامة رقمي وتجربة مؤقتة', priceDelta: 350 },
            { id: 'laser-gum', label: 'تحديد وتجميل اللثة بالليزر', priceDelta: 900 },
          ],
        },
      ],
    },
    {
      id: 'dental-implants',
      name: 'زراعة الأسنان',
      shortDescription: 'تعويض الأسنان المفقودة بغرسات تيتانيوم سويسرية وألمانية بدقة جراحية عالية.',
      description:
        'زراعة أسنان آمنة وغير مؤلمة تحت التخدير الموضعي باستخدام التصوير ثلاثي الأبعاد (CBCT) لتحديد موضع الغرسة بدقة متناهية مع تاج زيركون طبيعي المظهر.',
      price: 3800,
      categoryId: 'implants',
      image: '/images/dental-suite.jpg',
      badge: 'تقنية ألمانية وسويسرية',
      featured: true,
      popular: true,
      tags: ['زراعة الأسنان', 'استشاري جراحة'],
      prepTime: '45 دقيقة',
      caloriesOrDuration: 'شامل التاج النهائي',
      optionGroups: [
        {
          id: 'implant-brand',
          title: 'نوع الغرسة',
          required: true,
          options: [
            { id: 'german', label: 'غرسة ألمانية مع تاج زيركون', priceDelta: 0 },
            { id: 'swiss', label: 'غرسة سويسرية فاخرة (Straumann)', priceDelta: 1400 },
          ],
        },
      ],
    },
    {
      id: 'orthodontics',
      name: 'تقويم الأسنان',
      shortDescription: 'تقويم شفاف غير مرئي أو تقويم معدني دقيق لترتيب الأسنان وإطباق مثالي.',
      description:
        'خطة علاج متكاملة يشرف عليها أخصائي تقويم الأسنان باستخدام الماسح الضوئي الرقمي لمحاكاة حركة الأسنان والوصول لابتسامة متناسقة بأسرع وقت ممكن.',
      price: 4500,
      categoryId: 'ortho',
      image: '/images/orthodontics.jpg',
      badge: 'خطة تقسيط ميسرة',
      featured: true,
      popular: true,
      tags: ['تقويم الأسنان', 'شفاف ومعدني'],
      prepTime: 'استشارة 30 دقيقة',
      caloriesOrDuration: 'دفعة أولى مرنة',
      optionGroups: [
        {
          id: 'ortho-type',
          title: 'نوع التقويم',
          required: true,
          options: [
            { id: 'metal', label: 'تقويم معدني دقيق', priceDelta: 0 },
            { id: 'ceramic', label: 'تقويم خزفي (سيراميك)', priceDelta: 1500 },
            { id: 'clear-aligners', label: 'تقويم شفاف (إنفزلاين / قوالب)', priceDelta: 5500 },
          ],
        },
      ],
    },
    {
      id: 'teeth-whitening',
      name: 'تبييض الأسنان',
      shortDescription: 'تفتيح فوري آمن حتى 8 درجات في جلسة واحدة بتقنية الليزر البارد دون حساسية.',
      description:
        'جلسة تبييض احترافية تشمل تنظيف الأسنان المبدئي وحماية اللثة وتطبيق جل التبييض المعتمد عالمياً مع ضوء الليزر البارد للحصول على إشراقة فورية وطبيعية.',
      price: 850,
      compareAtPrice: 1100,
      categoryId: 'whitening',
      image: '/images/hollywood-smile.jpg',
      badge: 'نتيجة فورية',
      featured: false,
      popular: true,
      tags: ['تبييض الأسنان', 'جلسة واحدة'],
      prepTime: '50 دقيقة',
      caloriesOrDuration: 'تفتيح فوري وآمن',
      optionGroups: [
        {
          id: 'whitening-type',
          title: 'نوع التبييض',
          required: true,
          options: [
            { id: 'in-office', label: 'تبييض بالعيادة (ليزر بارد)', priceDelta: 0 },
            { id: 'combined', label: 'تبييض بالعيادة + قوالب منزلية', priceDelta: 450 },
          ],
        },
      ],
    },
    {
      id: 'deep-cleaning',
      name: 'تنظيف وتلميع الأسنان وإزالة الجير',
      shortDescription: 'جلسة تنظيف احترافية بالموجات فوق الصوتية وتلميع بالهواء (AirFlow).',
      description:
        'إزالة كاملة للترسبات الجيرية والتصبغات السطحية الناتجة عن القهوة والشاي مع تلميع ناعم لحماية اللثة وانتعاش الفم.',
      price: 290,
      categoryId: 'whitening',
      image: '/images/dental-suite.jpg',
      tags: ['وقائي', 'لثة صحية'],
      prepTime: '30 دقيقة',
      caloriesOrDuration: 'جلسة كاملة',
    },
    {
      id: 'smile-consultation',
      name: 'استشارة وفحص شامل مع أشعة رقمية',
      shortDescription: 'فحص دقيق لجميع الأسنان واللثة مع أشعة بانوراما وخطة علاج مكتوبة.',
      description:
        'تقييم شامل مع طبيب مختص لمناقشة أهدافك التجميلية أو العلاجية واستلام خطة واضحة بالمدة والتكلفة المتوقعة.',
      price: 150,
      compareAtPrice: 250,
      categoryId: 'whitening',
      image: '/images/hero.jpg',
      badge: 'عرض البداية',
      tags: ['استشارة', 'أشعة 3D'],
      prepTime: '25 دقيقة',
      caloriesOrDuration: 'شامل التقرير',
    },
  ],

  reviewsSection: {
    eyebrow: `آراء مراجعينا في ${city}`,
    title: `تقييم ${cfg.rating || '4.9'} نجوم من أكثر من ${cfg.reviews || '1,480'} مراجع`,
    subtitle: 'نفخر بثقة مراجعينا وحرصنا على أدق تفاصيل الراحة والجمال الطبيعي للابتسامة.',
    averageRating: cfg.rating || '4.9',
    totalReviews: cfg.reviews || '1,480',
    ctaLabel: 'احجز استشارتك الآن',
    items: [
      {
        id: 'r1',
        author: 'لمى الشهري',
        role: `مراجعة موثقة · ${city}`,
        rating: 5,
        date: 'قبل يومين',
        text: `سويت هوليود سمايل في ${brandName} والنتيجة طبيعية جداً وراقية. الطبيب شرح لي كل خطوة وجربت التصميم الرقمي قبل التنفيذ.`,
        orderedItem: 'هوليود سمايل',
        platform: 'Google',
        avatarInitials: 'ل ش',
      },
      {
        id: 'r2',
        author: 'ماجد السالم',
        role: 'مراجع موثق',
        rating: 5,
        date: 'قبل أسبوع',
        text: 'عملت زراعة الأسنان بدون أي ألم يذكر، مستوى التعقيم والفخامة في العيادة ممتاز جداً والتنسيق عبر الواتساب سهل وسريع.',
        orderedItem: 'زراعة الأسنان',
        platform: 'Google',
        avatarInitials: 'م س',
      },
      {
        id: 'r3',
        author: 'دانة الحربي',
        role: 'مراجعة دائمة',
        rating: 5,
        date: 'قبل أسبوعين',
        text: 'أفضل تجربة تبييض وتنظيف أسنان جربتها، لم أشعر بحساسية بعدها والنتيجة فورية وملاحظة من أول جلسة.',
        orderedItem: 'تبييض الأسنان',
        platform: 'Instagram',
        avatarInitials: 'د ح',
      },
    ],
  },

  location: {
    eyebrow: `موقعنا في ${city}`,
    title: `تفضل بزيارتنا في ${address}`,
    city,
    addressLine1: address,
    addressLine2: city,
    neighborhood: city,
    landmark: `${address} · مدخل خاص ومواقف مريحة للمراجعين`,
    parkingNote: 'مواقف سيارات مجانية للمراجعين أمام العيادة',
    mapQueryUrl: `https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}`,
    coordinatesLabel: city,
    openLabel: 'نستقبل المواعيد اليوم',
    closedLabel: 'مغلق الآن',
    serviceRadius: `خدمة تنسيق المواعيد الفورية لجميع أحياء ${city}`,
    hours: [
      { day: 'السبت', shortDay: 'سبت', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الأحد', shortDay: 'أحد', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الإثنين', shortDay: 'إثنين', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الثلاثاء', shortDay: 'ثلاثاء', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الأربعاء', shortDay: 'أربعاء', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الخميس', shortDay: 'خميس', hours: '10:00 صباحاً – 9:00 مساءً' },
      { day: 'الجمعة', shortDay: 'جمعة', hours: 'مغلق', isClosed: true },
    ],
  },

  footer: {
    blurb: `${brandName} في ${city} — رعاية متقدمة لطب وتجميل الأسنان تجمع بين الخبرة الطبية وأرقى معايير الراحة والخصوصية.`,
    copyrightOwner: `${brandName} · ${englishName}`,
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
