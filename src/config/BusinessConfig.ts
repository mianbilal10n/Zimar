export type WhatsAppInquiryContext =
  | 'general'
  | 'wedding'
  | 'mehndi'
  | 'mayun'
  | 'nikkah'
  | 'barat_walima'
  | 'engagement'
  | 'birthday'
  | 'decoration'
  | 'planner'
  | 'gallery'
  | 'style'
  | 'service'
  | 'package';

export interface ServiceItem {
  id: string;
  confirmed: boolean;
  context: WhatsAppInquiryContext;
  title: string;
  titleUrdu: string;
  description: string;
  descriptionUrdu: string;
  image: string;
  imageAlt: string;
  imageAltUrdu: string;
  imagePosition?: string;
  featured?: boolean;
}

export interface EventStyleItem {
  id: string;
  editable: boolean;
  title: string;
  titleUrdu: string;
  subtitle: string;
  subtitleUrdu: string;
  description: string;
  descriptionUrdu: string;
  paletteNotes: string;
  paletteNotesUrdu: string;
  image: string;
  imageAlt: string;
  imageAltUrdu: string;
  imagePosition?: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Mehndi'
  | 'Mayun'
  | 'Nikkah'
  | 'Barat'
  | 'Walima'
  | 'Engagement'
  | 'Birthdays'
  | 'Floral Decoration'
  | 'Corporate Events'
  | 'Other Celebrations';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  titleUrdu: string;
  caption: string;
  captionUrdu: string;
  image: string;
  imageAlt: string;
  imageAltUrdu: string;
  imagePosition?: string;
  aspectClass: string;
  isVisualReference: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  nameUrdu: string;
  description: string;
  descriptionUrdu: string;
  inclusions: string[];
  inclusionsUrdu: string[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  customerNameUrdu: string;
  review: string;
  reviewUrdu: string;
  rating: number;
  eventType: string;
  eventTypeUrdu: string;
}

export interface FAQItem {
  id: string;
  question: string;
  questionUrdu: string;
  answer: string;
  answerUrdu: string;
}

/**
 * CENTRALIZED EDITABLE BUSINESS CONFIGURATION
 * Update owner-confirmed details below. Unconfirmed fields remain empty ("")
 * so unverified information is never fabricated on the website.
 */
export const BUSINESS_CONFIG = {
  businessName: 'Zimar',
  businessCategory: 'Event Planning / Event Decoration / Event Styling',
  businessCategoryUrdu: 'ایونٹ پلاننگ / ایونٹ ڈیکوریشن / ایونٹ اسٹائلنگ',
  tagline: 'EVENTS · DESIGN · CELEBRATIONS',
  taglineUrdu: 'تقریبات · ڈیزائن · خوشیاں',
  displayPhone: '0316 1549845',
  internationalPhone: '+92 316 1549845',
  whatsappNumber: '923161549845',
  whatsappUrl: 'https://wa.me/923161549845',
  callUrl: 'tel:+923161549845',

  // Owner-editable unconfirmed fields — populate when confirmed by owner
  city: '', // [OWNER TO CONFIRM]
  completeAddress: '', // [OWNER TO CONFIRM]
  serviceAreas: '', // [OWNER TO CONFIRM]
  businessEmail: '', // [OWNER TO CONFIRM]
  workingHours: '', // [OWNER TO CONFIRM]
  yearsOfExperience: '', // [OWNER TO CONFIRM]
  googleMapsEmbedUrl: '', // [OWNER TO CONFIRM — supply verified embed URL]
  googleMapsDirectionsUrl: '', // [OWNER TO CONFIRM — supply verified Google Maps URL]

  social: {
    instagram: {
      enabled: false, // Set to true once Instagram handle & URL are confirmed
      handle: '', // e.g. '@zimar.events' [OWNER TO CONFIRM]
      url: '', // [OWNER TO CONFIRM]
    },
    facebook: {
      enabled: false,
      label: 'Facebook',
      url: '', // [OWNER TO CONFIRM]
    },
    tiktok: {
      enabled: false,
      label: 'TikTok',
      url: '', // [OWNER TO CONFIRM]
    },
  },

  // Set confirmed: true once event package details are supplied by the owner
  packagesConfig: {
    confirmed: false,
    items: [
      {
        id: 'essential-celebration',
        name: 'Essential Celebration',
        nameUrdu: 'ایسینشل سیلیبریشن',
        description: 'Editable concept summary awaiting owner confirmation.',
        descriptionUrdu: 'تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی۔',
        inclusions: ['[OWNER TO CONFIRM]'],
        inclusionsUrdu: ['[تصدیق درکار]'],
      },
      {
        id: 'signature-experience',
        name: 'Signature Experience',
        nameUrdu: 'سگنیچر ایکسپیرینس',
        description: 'Editable concept summary awaiting owner confirmation.',
        descriptionUrdu: 'تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی۔',
        inclusions: ['[OWNER TO CONFIRM]'],
        inclusionsUrdu: ['[تصدیق درکار]'],
      },
      {
        id: 'royal-celebration',
        name: 'Royal Celebration',
        nameUrdu: 'رائل سیلیبریشن',
        description: 'Editable concept summary awaiting owner confirmation.',
        descriptionUrdu: 'تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی۔',
        inclusions: ['[OWNER TO CONFIRM]'],
        inclusionsUrdu: ['[تصدیق درکار]'],
      },
    ] as PackageItem[],
  },

  // Populate only with genuine verified customer testimonials
  testimonials: [] as TestimonialItem[],

  // Generated luxury photography assets
  images: {
    heroStage: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    heroMehndi: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    heroNikkah: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    aboutTablescape: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    venueBefore: '/src/assets/images/venue_before_empty_1796988206872.jpg',
    venueAfter: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
  },
} as const;

export const EVENT_SERVICES: ServiceItem[] = [
  {
    id: 'complete-wedding-planning',
    confirmed: false, // Hidden until owner confirms complete wedding management
    context: 'wedding',
    title: 'Complete Wedding Planning',
    titleUrdu: 'مکمل ویڈنگ پلاننگ',
    description: 'Coordinated celebration planning and visual direction across wedding events.',
    descriptionUrdu: 'شادی کی تمام تقریبات کی مربوط منصوبہ بندی اور جمالیاتی رہنمائی۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Grand Pakistani wedding stage with chandeliers and ivory arches',
    imageAltUrdu: 'فانوس اور آئیوری محرابوں کے ساتھ شاندار پاکستانی شادی کا اسٹیج',
    featured: true,
  },
  {
    id: 'wedding-decoration',
    confirmed: true,
    context: 'wedding',
    title: 'Wedding Decoration',
    titleUrdu: 'شادی کی سجاوٹ',
    description: 'Thoughtful architectural florals, warm candlelight, and refined drapery designed around your wedding atmosphere.',
    descriptionUrdu: 'آپ کی شادی کی تقریب کے لیے دلکش پھولوں کی آرائش، موم بتیوں کی روشنی اور نفیس ڈریپری۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Luxury Pakistani wedding decoration with cream drapery and ivory roses',
    imageAltUrdu: 'کریم ڈریپری اور سفید گلابوں کے ساتھ لگژری پاکستانی شادی کی سجاوٹ',
    imagePosition: 'center center',
    featured: true,
  },
  {
    id: 'wedding-stage-styling',
    confirmed: true,
    context: 'wedding',
    title: 'Wedding Stage Styling',
    titleUrdu: 'ویڈنگ اسٹیج اسٹائلنگ',
    description: 'Custom focal backdrops crafted with sculpted arches, silk canopies, and balanced floral framing.',
    descriptionUrdu: 'خوبصورت محرابوں، ریشمی سائبانوں اور متوازن پھولوں کے ساتھ منفرد اسٹیج ڈیزائن۔',
    image: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
    imageAlt: 'Styled wedding reception focal stage and floral arches',
    imageAltUrdu: 'پھولوں کی محرابوں سے آراستہ خوبصورت ویڈنگ اسٹیج',
    imagePosition: 'center 35%',
  },
  {
    id: 'mehndi-decoration',
    confirmed: true,
    context: 'mehndi',
    title: 'Mehndi Decoration',
    titleUrdu: 'مہندی کی سجاوٹ',
    description: 'Overhead marigold and jasmine garlands, warm brass lanterns, and inviting cushioned lounge seating.',
    descriptionUrdu: 'گیندے اور چمبیلی کے پھولوں کی جھالریں، پیتل کے فانوس اور آرام دہ نشستوں کا اہتمام۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Traditional Pakistani Mehndi courtyard canopy with marigold and jasmine',
    imageAltUrdu: 'گیندے اور موتیا کے پھولوں سے سجا روایتی پاکستانی مہندی صحن',
    imagePosition: 'center center',
    featured: true,
  },
  {
    id: 'mayun-decoration',
    confirmed: true,
    context: 'mayun',
    title: 'Mayun Decoration',
    titleUrdu: 'مایوں کی سجاوٹ',
    description: 'Sunlit floral backdrops, traditional brass accents, and intimate family seating arranged with warmth.',
    descriptionUrdu: 'دھوپ میں چمکتے پھولوں کا پس منظر، روایتی پیتل کا حسن اور خاندانی نشستوں کی خوبصورت ترتیب۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Warm sunlit Mayun floral styling and cushioned seating',
    imageAltUrdu: 'مایوں کی تقریب کے لیے گرم اور دلکش پھولوں کی سجاوٹ',
    imagePosition: 'left 65%',
  },
  {
    id: 'nikkah-decoration',
    confirmed: true,
    context: 'nikkah',
    title: 'Nikkah Decoration',
    titleUrdu: 'نکاح کی سجاوٹ',
    description: 'Serene ivory organza drapery, white floral arches, and timeless seating for a peaceful Nikkah ceremony.',
    descriptionUrdu: 'پرسکون نکاح کی تقریب کے لیے نفیس آئیوری آرگینزا، سفید پھولوں کی محراب اور باوقار نشستیں۔',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Serene ivory Nikkah ceremony pavilion with white hydrangeas',
    imageAltUrdu: 'سفید پھولوں اور آئیوری پردوں سے آراستہ نکاح کا پویلین',
    imagePosition: 'center center',
    featured: true,
  },
  {
    id: 'barat-decoration',
    confirmed: true,
    context: 'barat_walima',
    title: 'Barat Decoration',
    titleUrdu: 'بارات کی سجاوٹ',
    description: 'Regal entrance walkways, warm gold structural highlights, and dramatic reception lighting.',
    descriptionUrdu: 'شاہانہ داخلی راستہ، سنہری آرائشی عناصر اور استقبالیہ کی شاندار روشنی۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Grand Barat celebration hall with antique gold archways',
    imageAltUrdu: 'اینٹیک گولڈ محرابوں کے ساتھ بارات کی شاندار سجاوٹ',
    imagePosition: 'center 25%',
  },
  {
    id: 'walima-decoration',
    confirmed: true,
    context: 'barat_walima',
    title: 'Walima Decoration',
    titleUrdu: 'ولیمہ کی سجاوٹ',
    description: 'Refined ivory tablescapes, crystal chandeliers, and soft pastel botanical arrangements for an evening reception.',
    descriptionUrdu: 'استقبالیہ ولیمہ کے لیے نفیس آئیوری میزیں، کرسٹل فانوس اور نرم رنگوں کے پھول۔',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Elegant Walima tablescape with brass candlesticks and blush roses',
    imageAltUrdu: 'پیتل کی شمع دانوں اور گلابوں سے آراستہ ولیمہ کی میز',
    imagePosition: 'center center',
  },
  {
    id: 'engagement-decoration',
    confirmed: true,
    context: 'engagement',
    title: 'Engagement Decoration',
    titleUrdu: 'منگنی کی سجاوٹ',
    description: 'Romantic focal seating, delicate floral rings, and warm ambient styling for milestone engagements.',
    descriptionUrdu: 'منگنی کی یادگار تقریب کے لیے رومانوی نشست، پھولوں کی آرائش اور مدھم روشنی۔',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Engagement ceremony floral arch and elegant couple seating',
    imageAltUrdu: 'منگنی کی تقریب کے لیے پھولوں کی محراب اور خوبصورت نشست',
    imagePosition: 'center 35%',
  },
  {
    id: 'birthday-decoration',
    confirmed: true,
    context: 'birthday',
    title: 'Birthday Decoration',
    titleUrdu: 'سالگرہ کی سجاوٹ',
    description: 'Bespoke theme backdrops, styled dessert tables, and elevated floral accents for memorable birthdays.',
    descriptionUrdu: 'سالگرہ کی تقریبات کے لیے منفرد تھیم بیک ڈراپ، سجی ہوئی میزیں اور پھولوں کی دلکشی۔',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Elevated birthday dinner table with floral centerpiece and taper candles',
    imageAltUrdu: 'پھولوں اور موم بتیوں سے آراستہ سالگرہ کی عشائیہ میز',
    imagePosition: 'right center',
  },
  {
    id: 'bridal-shower-decoration',
    confirmed: true,
    context: 'decoration',
    title: 'Bridal Shower Decoration',
    titleUrdu: 'برائیڈل شاور کی سجاوٹ',
    description: 'Soft ivory and blush floral tables, delicate linen styling, and photogenic gathering corners.',
    descriptionUrdu: 'برائیڈل شاور کے لیے نرم گلابی اور آئیوری پھول، نفیس میز پوش اور فوٹو کارنر۔',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Intimate bridal shower table setting with ivory linen and garden roses',
    imageAltUrdu: 'برائیڈل شاور کے لیے گلابوں اور نفیس لنن سے سجی میز',
    imagePosition: 'left center',
  },
  {
    id: 'baby-shower-decoration',
    confirmed: true,
    context: 'decoration',
    title: 'Baby Shower Decoration',
    titleUrdu: 'بے بی شاور کی سجاوٹ',
    description: 'Gentle pastel botanicals, welcoming entrance displays, and warm family lounge styling.',
    descriptionUrdu: 'خوش آمدید کے لیے نرم رنگوں کے پھول، نفیس ڈسپلے اور خاندانی نشستوں کا اہتمام۔',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Soft botanical and ivory drapery styling for baby shower',
    imageAltUrdu: 'بے بی شاور کے لیے نرم رنگوں اور سفید پھولوں کی آرائش',
    imagePosition: 'left 45%',
  },
  {
    id: 'floral-decoration',
    confirmed: true,
    context: 'decoration',
    title: 'Floral Decoration',
    titleUrdu: 'پھولوں کی آرائش',
    description: 'Fresh seasonal blooms sculpted into ceremony arches, hanging installations, and centerpiece compositions.',
    descriptionUrdu: 'تازہ موسمی پھولوں سے بنی محرابیں، معلق آرائش اور میزوں کے حسین گلدان۔',
    image: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
    imageAlt: 'Abundant fresh floral arches framing arched venue windows',
    imageAltUrdu: 'تازہ پھولوں سے سجی بلند محرابیں',
    imagePosition: 'left 35%',
  },
  {
    id: 'event-entrance-styling',
    confirmed: true,
    context: 'decoration',
    title: 'Event Entrance Styling',
    titleUrdu: 'داخلی راستے کی سجاوٹ',
    description: 'Welcoming candlelit aisles, floral columns, and layered drapery that set the tone from arrival.',
    descriptionUrdu: 'مہمانوں کے استقبال کے لیے موم بتیوں سے روشن راہداری، پھولوں کے ستون اور ریشمی پردے۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Candlelit floral aisle leading toward main reception stage',
    imageAltUrdu: 'شمعوں اور پھولوں سے سجی استقبالیہ راہداری',
    imagePosition: 'center 85%',
  },
  {
    id: 'corporate-events',
    confirmed: true,
    context: 'decoration',
    title: 'Corporate Events',
    titleUrdu: 'کارپوریٹ تقریبات',
    description: 'Clean architectural staging, formal dinner styling, and composed visual environments for corporate gatherings.',
    descriptionUrdu: 'کارپوریٹ تقریبات اور عشائیوں کے لیے باوقار اسٹیج اور نفیس ماحول کی ترتیب۔',
    image: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
    imageAlt: 'Formal banquet hall with draped ceiling and dining tables',
    imageAltUrdu: 'باوقار کارپوریٹ عشائیے کے لیے آراستہ ہال',
    imagePosition: 'center 60%',
  },
  {
    id: 'customized-celebrations',
    confirmed: true,
    context: 'general',
    title: 'Customized Celebrations',
    titleUrdu: 'کسٹمائزڈ تقریبات',
    description: 'Tailored styling concepts shaped around your venue architecture, cultural traditions, and personal aesthetic.',
    descriptionUrdu: 'آپ کے وینیو، روایات اور ذاتی ذوق کے مطابق خاص طور پر تیار کردہ سجاوٹ کے تصورات۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Custom evening courtyard celebration under hanging lanterns',
    imageAltUrdu: 'فانوسوں کے سائے میں خصوصی تقریب کی سجاوٹ',
    imagePosition: 'center 25%',
  },
];

export const SIGNATURE_EVENT_STYLES: EventStyleItem[] = [
  {
    id: 'royal-elegance',
    editable: true,
    title: 'Royal Elegance',
    titleUrdu: 'شاہانہ وقار',
    subtitle: 'Architectural Gold & Chandelier Grandeur',
    subtitleUrdu: 'سنہری محرابیں اور فانوسوں کا وقار',
    description:
      'Defined by sculpted ivory archways, antique gold detailing, cascading chandeliers, and layered silk canopies crafted for grand evening receptions.',
    descriptionUrdu:
      'تراشیدہ آئیوری محرابوں، اینٹیک گولڈ نقش و نگار، چمکتے فانوسوں اور ریشمی سائبانوں پر مبنی شاندار استقبالیہ انداز۔',
    paletteNotes: 'Warm Ivory · Antique Gold · Candlelight',
    paletteNotesUrdu: 'گرم آئیوری · اینٹیک گولڈ · شمعوں کی روشنی',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Royal Elegance style wedding pavilion with crystal chandeliers and gold arches',
    imageAltUrdu: 'کرسٹل فانوس اور سنہری محرابوں والا شاہانہ ویڈنگ پویلین',
  },
  {
    id: 'floral-romance',
    editable: true,
    title: 'Floral Romance',
    titleUrdu: 'پھولوں کی لطافت',
    subtitle: 'Organic Botanicals & Soft Candlelight',
    subtitleUrdu: 'تازہ پھول اور مدھم شمعیں',
    description:
      'Abundant garden roses, cascading greenery, fine linen runners, and slender brass tapers coming together in a soft, poetic atmosphere.',
    descriptionUrdu:
      'باغیچے کے تازہ گلاب، ہریالی، نفیس لنن اور پیتل کی شمع دانوں کا حسین امتزاج جو ایک شاعرانہ ماحول تخلیق کرتا ہے۔',
    paletteNotes: 'Cream Roses · Sage Foliage · Soft Brass',
    paletteNotesUrdu: 'کریم گلاب · سبز پتے · نرم پیتل',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Floral Romance reception table with garden roses and tall brass candlesticks',
    imageAltUrdu: 'گلابوں اور پیتل کی شمع دانوں سے سجی رومانوی میز',
  },
  {
    id: 'traditional-pakistani',
    editable: true,
    title: 'Traditional Pakistani',
    titleUrdu: 'روایتی پاکستانی انداز',
    subtitle: 'Heritage Marigold, Jasmine & Brass Craft',
    subtitleUrdu: 'گیندے، چمبیلی اور روایتی پیتل کا حسن',
    description:
      'Celebrating rich heritage with hand-strung marigold and motia garlands, glowing brass lanterns, courtyard carpets, and patterned bolster seating.',
    descriptionUrdu:
      'گیندے اور موتیا کے ہار، پیتل کے فانوس، قالین اور روایتی گاؤ تکیوں کے ساتھ پاکستانی ثقافت کی بھرپور عکاسی۔',
    paletteNotes: 'Saffron Marigold · White Jasmine · Heritage Brass',
    paletteNotesUrdu: 'زعفرانی گیندا · سفید موتیا · روایتی پیتل',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Traditional Pakistani Mehndi courtyard adorned with marigold and jasmine',
    imageAltUrdu: 'گیندے اور موتیا سے آراستہ روایتی پاکستانی مہندی کا صحن',
  },
  {
    id: 'modern-minimal',
    editable: true,
    title: 'Modern Minimal',
    titleUrdu: 'جدید سادگی',
    subtitle: 'Sheer Drapery & Refined Architectural Restraint',
    subtitleUrdu: 'نفیس پردے اور متوازن سادگی',
    description:
      'Clean silhouettes, breathable sheer organza, monochromatic ivory florals, and serene daylight spaces where every element has room to breathe.',
    descriptionUrdu:
      'سادہ خطوط، ہلکی آئیوری آرگینزا، ہم رنگ سفید پھول اور دن کی روشن فضا جہاں ہر جزو نکھر کر سامنے آتا ہے۔',
    paletteNotes: 'Pure Ivory · Sheer Organza · Olive Leaf',
    paletteNotesUrdu: 'خالص آئیوری · ہلکی آرگینزا · زیتون کے پتے',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Modern Minimal daylight Nikkah pavilion with clean ivory drapery',
    imageAltUrdu: 'سادہ اور نفیس آئیوری پردوں والا جدید نکاح پویلین',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Mehndi',
  'Mayun',
  'Nikkah',
  'Barat',
  'Walima',
  'Engagement',
  'Birthdays',
  'Floral Decoration',
  'Corporate Events',
  'Other Celebrations',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-wedding-1',
    category: 'Weddings',
    title: 'Candlelit Grand Pavilion',
    titleUrdu: 'شمعوں سے روشن شاندار پویلین',
    caption: 'Visual concept reference — Ivory and antique gold archway stage with crystal chandeliers.',
    captionUrdu: 'تصوراتی حوالہ — کرسٹل فانوسوں اور اینٹیک گولڈ محرابوں والا اسٹیج۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Luxury Pakistani wedding pavilion concept with chandeliers and gold arches',
    imageAltUrdu: 'فانوس اور سنہری محرابوں والا پاکستانی شادی کا پویلین',
    aspectClass: 'aspect-[16/10]',
    isVisualReference: true,
  },
  {
    id: 'port-mehndi-1',
    category: 'Mehndi',
    title: 'Courtyard Marigold Canopy',
    titleUrdu: 'صحن میں گیندے کا سائبان',
    caption: 'Visual concept reference — Overhead jasmine and marigold canopy with warm brass lanterns.',
    captionUrdu: 'تصوراتی حوالہ — گیندے اور موتیا کے پھولوں کا سائبان اور پیتل کے فانوس۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Mehndi courtyard floral canopy concept with marigold and brass lanterns',
    imageAltUrdu: 'مہندی کی تقریب کے لیے گیندے اور فانوسوں کی سجاوٹ',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-nikkah-1',
    category: 'Nikkah',
    title: 'Daylight Organza Nikkah',
    titleUrdu: 'دن کی روشنی میں نکاح کا منظر',
    caption: 'Visual concept reference — Sheer organza drapery and asymmetrical ivory rose arch.',
    captionUrdu: 'تصوراتی حوالہ — ہلکی آرگینزا اور سفید گلابوں کی محراب۔',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Nikkah ceremony pavilion concept with ivory roses and olive greenery',
    imageAltUrdu: 'سفید گلابوں اور آئیوری پردوں والا نکاح کا منظر',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-walima-1',
    category: 'Walima',
    title: 'Golden Hour Tablescape',
    titleUrdu: 'گولڈن آور عشائیہ میز',
    caption: 'Visual concept reference — Porcelain chargers, brass taper candles, and blush roses.',
    captionUrdu: 'تصوراتی حوالہ — پیتل کی شمع دانیں اور نرم گلابوں سے آراستہ میز۔',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Walima dinner tablescape concept with brass candlesticks',
    imageAltUrdu: 'ولیمہ کے عشائیے کے لیے سجی ہوئی میز',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-floral-1',
    category: 'Floral Decoration',
    title: 'Arched Window Botanicals',
    titleUrdu: 'محرابی کھڑکیوں پر پھولوں کی بہار',
    caption: 'Visual concept reference — Full architectural window framing in white blooms and foliage.',
    captionUrdu: 'تصوراتی حوالہ — سفید پھولوں اور ہریالی سے سجی بلند محرابیں۔',
    image: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
    imageAlt: 'Floral arch installation inside classic stone banquet hall',
    imageAltUrdu: 'ہال کے اندر پھولوں کی بلند محرابوں کی آرائش',
    aspectClass: 'aspect-[16/11]',
    isVisualReference: true,
  },
  {
    id: 'port-barat-1',
    category: 'Barat',
    title: 'Lantern & Floral Aisle',
    titleUrdu: 'فانوس اور پھولوں کی راہداری',
    caption: 'Visual concept reference — Glowing walkway styling for grand evening Barat arrivals.',
    captionUrdu: 'تصوراتی حوالہ — بارات کے شاندار استقبال کے لیے روشن راہداری۔',
    image: '/src/assets/images/hero_wedding_stage_1796988203582.jpg',
    imageAlt: 'Evening Barat entrance aisle lined with candles and white florals',
    imageAltUrdu: 'شمعوں اور سفید پھولوں سے سجی بارات کی راہداری',
    imagePosition: 'center 82%',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-mayun-1',
    category: 'Mayun',
    title: 'Heritage Courtyard Seating',
    titleUrdu: 'روایتی صحن کی نشست',
    caption: 'Visual concept reference — Warm saffron bolsters and floral low tables for Mayun gatherings.',
    captionUrdu: 'تصوراتی حوالہ — مایوں کی تقریب کے لیے زعفرانی گاؤ تکیے اور پھولوں کی سجاوٹ۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Mayun lounge seating with saffron bolsters and marigold garlands',
    imageAltUrdu: 'مایوں کے لیے روایتی نشستوں اور گیندے کے ہاروں کی سجاوٹ',
    imagePosition: 'left 75%',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-engagement-1',
    category: 'Engagement',
    title: 'Intimate Floral Ring Arch',
    titleUrdu: 'منگنی کی خوبصورت محراب',
    caption: 'Visual concept reference — Soft cream hydrangeas and ivory seating for engagement ceremonies.',
    captionUrdu: 'تصوراتی حوالہ — منگنی کی تقریب کے لیے سفید پھولوں کی محراب۔',
    image: '/src/assets/images/hero_nikkah_floral_1796988203865.jpg',
    imageAlt: 'Engagement ceremony floral arch concept',
    imageAltUrdu: 'منگنی کی تقریب کے لیے پھولوں کی محراب',
    imagePosition: 'center 30%',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-birthday-1',
    category: 'Birthdays',
    title: 'Candlelit Milestone Dinner',
    titleUrdu: 'سالگرہ کی پُرکشش عشائیہ میز',
    caption: 'Visual concept reference — Warm taper candles and linen drapery for intimate birthday dinners.',
    captionUrdu: 'تصوراتی حوالہ — سالگرہ کے خصوصی عشائیے کے لیے شمعیں اور گلاب۔',
    image: '/src/assets/images/about_editorial_tablescape_1796988204648.jpg',
    imageAlt: 'Birthday dinner table styling concept with roses and glassware',
    imageAltUrdu: 'سالگرہ کے عشائیے کے لیے میز کی خوبصورت ترتیب',
    imagePosition: 'right 45%',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
  {
    id: 'port-corporate-1',
    category: 'Corporate Events',
    title: 'Gala Banquet Drapery',
    titleUrdu: 'کارپوریٹ گالا کی آرائش',
    caption: 'Visual concept reference — Symmetrical banquet dining under draped ivory silk canopies.',
    captionUrdu: 'تصوراتی حوالہ — ریشمی سائبانوں کے نیچے باوقار کارپوریٹ عشائیہ۔',
    image: '/src/assets/images/venue_after_transformed_1796988205184.jpg',
    imageAlt: 'Formal gala reception hall with chandeliers and round dining tables',
    imageAltUrdu: 'کارپوریٹ گالا کے لیے آراستہ شاندار ہال',
    imagePosition: 'center 65%',
    aspectClass: 'aspect-[16/10]',
    isVisualReference: true,
  },
  {
    id: 'port-other-1',
    category: 'Other Celebrations',
    title: 'Bespoke Evening Gathering',
    titleUrdu: 'خصوصی شام کی تقریب',
    caption: 'Visual concept reference — Custom lantern and floral mood tailored to private celebrations.',
    captionUrdu: 'تصوراتی حوالہ — نجی تقریبات کے لیے فانوسوں اور پھولوں کا خاص ماحول۔',
    image: '/src/assets/images/hero_mehndi_celebration_1796988203797.jpg',
    imageAlt: 'Evening outdoor celebration styling under hanging brass lanterns',
    imageAltUrdu: 'فانوسوں کے نیچے خصوصی شام کی سجاوٹ',
    imagePosition: 'right 35%',
    aspectClass: 'aspect-[4/3]',
    isVisualReference: true,
  },
];

export const ZIMAR_FAQS: FAQItem[] = [
  {
    id: 'faq-contact',
    question: 'How can I contact Zimar?',
    questionUrdu: 'میں زیمار سے کیسے رابطہ کر سکتا ہوں؟',
    answer:
      'You can reach Zimar directly on WhatsApp at +92 316 1549845 or call 0316 1549845 to discuss your upcoming event.',
    answerUrdu:
      'آپ اپنی آنے والی تقریب کے بارے میں گفتگو کے لیے زیمار سے براہِ راست واٹس ایپ (+92 316 1549845) یا فون (0316 1549845) پر رابطہ کر سکتے ہیں۔',
  },
  {
    id: 'faq-early',
    question: 'How early should I plan my event?',
    questionUrdu: 'مجھے اپنی تقریب کی منصوبہ بندی کتنی جلدی شروع کرنی چاہیے؟',
    answer:
      'Reaching out as soon as your celebration dates are set gives us comfortable time to explore concepts, styling ideas, and venue details together.',
    answerUrdu:
      'جیسے ہی آپ کی تقریب کی تاریخیں طے ہوں، رابطہ کرنا بہتر رہتا ہے تاکہ تصورات، اسٹائلنگ اور وینیو کی تفصیلات پر اطمینان سے کام کیا جا سکے۔',
  },
  {
    id: 'faq-custom-theme',
    question: 'Can I request a customized event theme?',
    questionUrdu: 'کیا میں اپنی مرضی کے مطابق کسٹمائزڈ ایونٹ تھیم کی درخواست کر سکتا ہوں؟',
    answer:
      'Yes. Zimar creates personalized event decoration concepts and tailored themes shaped around your color palette, venue, and preferences.',
    answerUrdu:
      'جی ہاں۔ زیمار آپ کے پسندیدہ رنگوں، وینیو اور ذوق کے مطابق منفرد اور کسٹمائزڈ ڈیکوریشن تصورات تیار کرتا ہے۔',
  },
  {
    id: 'faq-wedding-decor',
    question: 'Do you provide wedding decoration?',
    questionUrdu: 'کیا آپ شادی کی سجاوٹ کی خدمات فراہم کرتے ہیں؟',
    answer:
      'Yes. We design thoughtful decoration and stage styling for Nikkah, Mayun, Mehndi, Barat, Walima, and wedding celebrations.',
    answerUrdu:
      'جی ہاں۔ ہم نکاح، مایوں، مہندی، بارات، ولیمہ اور شادی کی دیگر تقریبات کے لیے نفیس سجاوٹ اور اسٹیج اسٹائلنگ فراہم کرتے ہیں۔',
  },
  {
    id: 'faq-inspiration',
    question: 'Can I share inspiration photographs?',
    questionUrdu: 'کیا میں اپنی پسند کی حوالہ جاتی تصاویر شیئر کر سکتا ہوں؟',
    answer:
      'Certainly. Feel free to send your reference photographs, color inspirations, or mood boards directly via WhatsApp so we understand your taste.',
    answerUrdu:
      'یقیناً۔ آپ اپنی پسندیدہ تصاویر، رنگوں کے نمونے یا آئیڈیاز براہِ راست واٹس ایپ پر شیئر کر سکتے ہیں تاکہ ہم آپ کے ذوق کو بہتر طور پر سمجھ سکیں۔',
  },
  {
    id: 'faq-availability',
    question: 'How can I inquire about availability?',
    questionUrdu: 'میں تاریخ کی دستیابی کے بارے میں کیسے معلوم کر سکتا ہوں؟',
    answer:
      'Complete our five-step Plan Your Event selector on this page or tap Inquire on WhatsApp with your preferred event date to check availability.',
    answerUrdu:
      'اس صفحے پر موجود پانچ مراحل پر مشتمل ایونٹ پلانر استعمال کریں یا اپنی مطلوبہ تاریخ کے ساتھ واٹس ایپ پر رابطہ کر کے دستیابی معلوم کریں۔',
  },
  {
    id: 'faq-requirements',
    question: 'How can I discuss my event requirements?',
    questionUrdu: 'میں اپنی تقریب کی ضروریات پر کیسے بات کر سکتا ہوں؟',
    answer:
      'Start a conversation on WhatsApp or call 0316 1549845 and share your occasion type, approximate guest count, preferred style, and venue details.',
    answerUrdu:
      'واٹس ایپ پر پیغام بھیجیں یا 0316 1549845 پر کال کریں اور تقریب کی نوعیت، مہمانوں کی اندازاً تعداد، پسندیدہ انداز اور وینیو کی تفصیلات شیئر کریں۔',
  },
];

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getContextualWhatsAppMessage(
  context: WhatsAppInquiryContext,
  detail?: string,
  lang: 'en' | 'ur' = 'en'
): string {
  if (lang === 'ur') {
    switch (context) {
      case 'wedding':
        return 'السلام علیکم! میں زیمار کے ساتھ اپنی شادی کی تقریب کی سجاوٹ اور اسٹائلنگ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔';
      case 'mehndi':
        return 'السلام علیکم! میں زیمار سے مہندی کی تقریب کی سجاوٹ کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔';
      case 'mayun':
        return 'السلام علیکم! میں زیمار سے مایوں کی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔';
      case 'nikkah':
        return 'السلام علیکم! میں زیمار سے نکاح کی تقریب کی سجاوٹ اور اسٹائلنگ کے بارے میں معلومات چاہتا/چاہتی ہوں۔';
      case 'barat_walima':
        return `السلام علیکم! میں زیمار سے ${detail || 'بارات / ولیمہ'} کی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔`;
      case 'engagement':
        return 'السلام علیکم! میں زیمار سے منگنی کی تقریب کی سجاوٹ کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔';
      case 'birthday':
        return 'السلام علیکم! میں زیمار سے سالگرہ کی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔';
      case 'decoration':
        return `السلام علیکم! میں زیمار سے ${detail || 'ایونٹ ڈیکوریشن'} کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔`;
      case 'style':
        return `السلام علیکم! مجھے زیمار کا "${detail || 'سگنیچر'}" ایونٹ اسٹائل پسند آیا ہے اور میں اس پر بات کرنا چاہتا/چاہتی ہوں۔`;
      case 'service':
        return `السلام علیکم! میں زیمار کی "${detail || 'ایونٹ ڈیکوریشن'}" سروس کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔`;
      case 'gallery':
        return `السلام علیکم! میں نے زیمار کی گیلری میں ${detail || 'ایونٹ'} کے تصورات دیکھے اور مزید گفتگو کرنا چاہتا/چاہتی ہوں۔`;
      case 'package':
        return `السلام علیکم! میں زیمار کے "${detail || 'ایونٹ'}" پیکیج کے بارے میں تفصیلات جاننا چاہتا/چاہتی ہوں۔`;
      default:
        return 'السلام علیکم! میں اپنی آنے والی تقریب کے لیے زیمار کی خدمات کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔';
    }
  }

  switch (context) {
    case 'wedding':
      return 'Assalam-o-Alaikum! I would like to inquire with Zimar regarding Wedding Decoration & Styling for an upcoming celebration.';
    case 'mehndi':
      return 'Assalam-o-Alaikum! I am interested in Mehndi Decoration concepts with Zimar and would love to discuss details.';
    case 'mayun':
      return 'Assalam-o-Alaikum! I would like to inquire with Zimar about Mayun Decoration and styling options.';
    case 'nikkah':
      return 'Assalam-o-Alaikum! I would like to discuss Nikkah Decoration and serene ceremony styling with Zimar.';
    case 'barat_walima':
      return `Assalam-o-Alaikum! I would like to inquire with Zimar about ${detail || 'Barat / Walima'} Decoration concepts.`;
    case 'engagement':
      return 'Assalam-o-Alaikum! I am planning an Engagement celebration and would love to explore decoration styling with Zimar.';
    case 'birthday':
      return 'Assalam-o-Alaikum! I would like to discuss Birthday Decoration concepts with Zimar.';
    case 'decoration':
      return `Assalam-o-Alaikum! I would like to inquire about ${detail || 'Event Decoration'} services with Zimar.`;
    case 'style':
      return `Assalam-o-Alaikum! I loved the "${detail || 'Signature'}" event style on Zimar and would like to discuss it for my event.`;
    case 'service':
      return `Assalam-o-Alaikum! I would like to inquire about "${detail || 'Event Decoration'}" with Zimar.`;
    case 'gallery':
      return `Assalam-o-Alaikum! I was browsing the ${detail || 'Event'} visual gallery on Zimar and would love to discuss similar styling ideas.`;
    case 'package':
      return `Assalam-o-Alaikum! I would like to ask about the "${detail || 'Celebration'}" package options with Zimar.`;
    case 'planner':
      return detail || 'Assalam-o-Alaikum! I would like to discuss my event plan with Zimar.';
    default:
      return 'Assalam-o-Alaikum! I am planning a special celebration and would like to discuss event styling and decoration with Zimar.';
  }
}
