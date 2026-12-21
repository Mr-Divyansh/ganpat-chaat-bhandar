import type { GalleryItem, MenuCategory, MenuItem } from '../types';

/**
 * Editable restaurant configuration for Ganpat Chaat Bhandar.
 */
export const RESTAURANT_INFO = {
  name: 'Ganpat Chaat Bhandar',
  shortName: 'Ganpat',
  tagline: 'The Taste of Tradition.',
  supportingLine:
    'Freshly crushed golgappe, hot tawa aloo tikki, crisp raj kachori and comforting evening plates in Bannadevi.',
  cityLabel: 'Bannadevi, Aligarh',
  regionLabel: 'Uttar Pradesh, India',
  preparedBy: 'API Devs',
  addressDisplay: 'Ganpat Chaat Bhandar, Bannadevi, Aligarh, Uttar Pradesh',
  coordinatesDisplay: '27.8978° N, 78.0584° E',
  phoneDisplay: 'Available at the counter & Google listing',
  whatsappDisplay: 'Direct messaging setup ready',
  hoursDisplay: 'Open daily — check Google Maps for live hours',
  verifiedPhoneHref: '',
  verifiedWhatsappNumber: '',
  verifiedMapsUrl:
    'https://www.google.co.in/maps/place/Ganpat+Chaat+Bhandar+Bannadevi/@27.8978262,78.0558731,17z/data=!3m1!4b1!4m6!3m5!1s0x3974a50007114265:0x302567e6bb9a86bf!8m2!3d27.8978262!4d78.058448!16s%2Fg%2F11y8n0638x!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=27.8978262,78.058448+(Ganpat+Chaat+Bhandar+Bannadevi)&hl=en&z=17&output=embed',
  verifiedInstagramUrl: '',
  verifiedFacebookUrl: '',
  storySubtitle:
    'Crisp puris, cold dahi, tamarind saunth and roasted spices finished right before serving on GT Road.',
  priceDisclaimer:
    'Indicative menu prices shown here — please check the counter board for latest daily rates.',
  imageryDisclaimer:
    'Dish photography depicting our core chaat, South Indian, momos, Indo-Chinese, sweets and drinks.',
} as const;

export const IMAGE_ASSETS = {
  heroFeast: '/src/assets/images/hero_chaat_feast_1797885218294.jpg',
  golgappe: '/src/assets/images/dish_golgappe_1797885218464.jpg',
  alooTikki: '/src/assets/images/dish_aloo_tikki_1797885218154.jpg',
  alooTikkiPlain: '/src/assets/images/dish_aloo_tikki_plain.jpg',
  alooTikkiDahi: '/src/assets/images/dish_aloo_tikki_dahi_v2.jpg',
  rajKachori: '/src/assets/images/dish_raj_kachori_1797885219073.jpg',
  pavBhaji: '/src/assets/images/dish_pav_bhaji_1797885220547.jpg',
  dahiBhalla: '/src/assets/images/dish_dahi_bhalla.jpg',
  papdiChaat: '/src/assets/images/dish_papdi_chaat.jpg',
  plainDosa: '/src/assets/images/dish_plain_dosa_1797885221078.jpg',
  masalaDosa: '/src/assets/images/dish_masala_dosa.jpg',
  idliSambar: '/src/assets/images/dish_idli_sambar.jpg',
  vegChowmein: '/src/assets/images/dish_veg_chowmein_v2.jpg',
  chilliPaneer: '/src/assets/images/dish_chilli_paneer_v2.jpg',
  steamedMomos: '/src/assets/images/dish_steamed_momos.jpg',
  paneerMomos: '/src/assets/images/dish_paneer_momos_v2.jpg',
  gulabJamun: '/src/assets/images/dish_gulab_jamun.jpg',
  rasmalai: '/src/assets/images/dish_rasmalai.jpg',
  masalaChaas: '/src/assets/images/dish_masala_chaas.jpg',
  sweetLassi: '/src/assets/images/dish_sweet_lassi.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'All Items',
  'Ganpat Special Chaat',
  'Golgappe & Chaat',
  'South Indian',
  'Chinese',
  'Momos',
  'Sweets',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  // Ganpat Special Chaat
  {
    id: 'aloo-tikki-without-chole',
    name: 'Aloo Tikki without Chole',
    category: 'Ganpat Special Chaat',
    description:
      'Two crisp tawa-seared potato patties served straight with sweet tamarind saunth, sharp green chutney, and roasted jeera.',
    price: 140,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Tangy',
    image: IMAGE_ASSETS.alooTikkiPlain,
    imageAlt: 'Crisp golden aloo tikki patties served alongside green mint chutney, tamarind saunth and curd',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'aloo-tikki-with-chole',
    name: 'Aloo Tikki with Chole',
    category: 'Ganpat Special Chaat',
    description:
      'Our crisp golden tikki buried under slow-cooked spiced chole, sweet-tart chutneys, ginger matchsticks, and pomegranate.',
    price: 170,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.alooTikki,
    imageAlt: 'Aloo tikki topped with spiced chole, chutneys, sev and pomegranate',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'aloo-tikki-with-dahi-aloo',
    name: 'Aloo Tikki with Dahi Aloo',
    category: 'Ganpat Special Chaat',
    description:
      'Crisp chaat topped with cold whisked dahi, seasoned potatoes, dark tamarind saunth, and crisp fine sev.',
    price: 185,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Tangy',
    image: IMAGE_ASSETS.alooTikkiDahi,
    imageAlt: 'Chaat plate layered with chilled curd, fine yellow sev, mint coriander and tangy tamarind chutney',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'special-raj-kachori',
    name: 'Special Raj Kachori Chaat',
    category: 'Ganpat Special Chaat',
    description:
      'Giant crisp kachori cracked open and packed with chilled dahi, sprouts, potatoes, boondi, saunth, and pomegranate seeds.',
    price: 200,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Tangy',
    image: IMAGE_ASSETS.rajKachori,
    imageAlt: 'Royal puffed raj kachori chaat topped with curd, chutneys, sev and pomegranate',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'mumbai-pav-bhaji',
    name: 'Butter Pav Bhaji',
    category: 'Ganpat Special Chaat',
    description:
      'Thick spiced vegetable bhaji simmered on the flat griddle, finished with melting butter, raw onion, lime, and toasted pav.',
    price: 180,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.pavBhaji,
    imageAlt: 'Warm buttered pav bhaji served in a copper bowl with toasted pav buns',
    artVariant: 'pavbhaji',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // Golgappe & Chaat
  {
    id: 'golgappe-16',
    name: 'Golgappe (16 pieces)',
    category: 'Golgappe & Chaat',
    description:
      'Thin crisp hollow puris with chilled mint-green teekha pani, sweet tamarind pani, and spiced potato-chana masala.',
    price: 220,
    servingNote: '16 pieces · Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Tangy',
    image: IMAGE_ASSETS.golgappe,
    imageAlt: 'Sixteen crispy golgappe pani puri served with mint and tamarind flavoured waters',
    artVariant: 'golgappe',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'dahi-bhalla-chaat',
    name: 'Dahi Bhalla',
    category: 'Golgappe & Chaat',
    description:
      'Soft soaked lentil bhallas dressed in cold creamy curd, roasted cumin, fine sev, and sweet-sour tamarind chutney.',
    price: 160,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Mild',
    image: IMAGE_ASSETS.dahiBhalla,
    imageAlt: 'Soft dahi bhalla lentil dumplings soaked in creamy yogurt and garnished with golden sev',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'papdi-chaat',
    name: 'Crisp Papdi Chaat',
    category: 'Golgappe & Chaat',
    description:
      'Flaky crisp papdis swimming in whipped curd, mint chutney, sweet saunth, spiced potato, and pomegranate.',
    price: 150,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Tangy',
    image: IMAGE_ASSETS.papdiChaat,
    imageAlt: 'Crisp papdi chaat in chilled curd swirled with green mint chutney, tamarind and pomegranate seeds',
    artVariant: 'chaat',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // South Indian
  {
    id: 'plain-dosa',
    name: 'Plain Dosa',
    category: 'South Indian',
    description:
      'Thin golden crepe crisped on the hot tawa and served with hot lentil sambar and fresh coconut-tomato chutneys.',
    price: 190,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Mild',
    image: IMAGE_ASSETS.plainDosa,
    imageAlt: 'Golden crispy plain dosa rolled on a banana leaf with chutneys and sambar',
    artVariant: 'dosa',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    category: 'South Indian',
    description:
      'Golden dosa folded around warm mustard-tempered potato masala, plated on banana leaf with sambar and coconut chutney.',
    price: 220,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.masalaDosa,
    imageAlt: 'Crisp golden masala dosa served on a banana leaf with sambar and white coconut chutney',
    artVariant: 'dosa',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'idli-sambar',
    name: 'Steamed Idli Sambar',
    category: 'South Indian',
    description:
      'Soft hot steamed rice-lentil idlis served on banana leaf with steaming vegetable sambar, coconut and mint chutneys.',
    price: 150,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Mild',
    image: IMAGE_ASSETS.idliSambar,
    imageAlt: 'Steamed white idli topped with warm sambar and twin coconut and green chutneys on a banana leaf',
    artVariant: 'dosa',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // Chinese
  {
    id: 'veg-chowmein',
    name: 'Classic Veg Chowmein',
    category: 'Chinese',
    description:
      'Desi street-style wok-tossed noodles with crisp cabbage, green chilli, fresh coriander, soy and black pepper.',
    price: 180,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.vegChowmein,
    imageAlt: 'Plate of spicy Indian-style veg chowmein noodles garnished with fresh coriander and crisp veggies',
    artVariant: 'chinese',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'chilli-paneer-dry',
    name: 'Chilli Paneer',
    category: 'Chinese',
    description:
      'Crispy paneer cubes tossed on high flame with capsicum, onion, garlic, green chillies and glossy spicy-tangy glaze.',
    price: 240,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.chilliPaneer,
    imageAlt: 'Glossy spicy chilli paneer cubes tossed with capsicum, onions and spring onion greens',
    artVariant: 'chinese',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // Momos
  {
    id: 'steamed-momos-8',
    name: 'Steamed Momos (8 pieces)',
    category: 'Momos',
    description:
      'Soft hand-pleated vegetable dumplings straight from the steamer with sharp roasted-red-chilli garlic chutney.',
    price: 210,
    servingNote: '8 pieces · Indicative price',
    isVeg: true,
    isBestseller: true,
    isSignature: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.steamedMomos,
    imageAlt: 'Steamed pleated vegetable momos served hot beside spicy red chilli garlic chutney',
    artVariant: 'momos',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'paneer-momos-8',
    name: 'Paneer Steamed Momos (8 pieces)',
    category: 'Momos',
    description:
      'Juicy paneer-stuffed dumplings lightly seared golden and served with a fiery bowl of red street-style chutney.',
    price: 230,
    servingNote: '8 pieces · Indicative price',
    isVeg: true,
    spiceLevel: 'Medium',
    image: IMAGE_ASSETS.paneerMomos,
    imageAlt: 'Platter of crisp golden-bottomed paneer momos arranged around a bowl of spicy red chutney',
    artVariant: 'momos',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // Sweets
  {
    id: 'gulab-jamun',
    name: 'Warm Gulab Jamun',
    category: 'Sweets',
    description:
      'Soft khoya dumplings fried deep golden and soaked warm in cardamom syrup, topped with crushed pistachio.',
    price: 120,
    servingNote: 'Indicative price',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Sweet',
    image: IMAGE_ASSETS.gulabJamun,
    imageAlt: 'Glass bowl of warm golden gulab jamun in syrup topped with crushed nuts',
    artVariant: 'sweets',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'rasmalai',
    name: 'Chilled Rasmalai',
    category: 'Sweets',
    description:
      'Spongy chenna discs chilled in thick saffron-cardamom rabdi milk with toasted almonds and pistachio.',
    price: 150,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Sweet',
    image: IMAGE_ASSETS.rasmalai,
    imageAlt: 'Chilled saffron rasmalai soaked in golden milk and topped with sliced almonds and pistachios',
    artVariant: 'sweets',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },

  // Beverages
  {
    id: 'masala-chaas',
    name: 'Spiced Masala Chaas',
    category: 'Beverages',
    description:
      'Cold frothy buttermilk churned with fresh mint, roasted jeera, black salt and a quick hint of green chilli.',
    price: 80,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Mild',
    image: IMAGE_ASSETS.masalaChaas,
    imageAlt: 'Frothy chilled glass of green mint spiced masala chaas topped with fresh mint leaves',
    artVariant: 'beverages',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
  {
    id: 'kulhad-lassi',
    name: 'Classic Sweet Lassi',
    category: 'Beverages',
    description:
      'Thick hand-churned cold yogurt lassi finished with roasted spice dust and creamy malai — built to cool hot chaat.',
    price: 110,
    servingNote: 'Indicative price',
    isVeg: true,
    spiceLevel: 'Sweet',
    image: IMAGE_ASSETS.sweetLassi,
    imageAlt: 'Chilled thick creamy lassi served in a glass and carafe with roasted spice garnish',
    artVariant: 'beverages',
    priceNote: 'Indicative rate — confirm current price at the counter.',
  },
];

export const SIGNATURE_IDS = [
  'aloo-tikki-with-chole',
  'golgappe-16',
  'special-raj-kachori',
  'mumbai-pav-bhaji',
  'plain-dosa',
  'steamed-momos-8',
] as const;

export const SIGNATURE_DISHES: MenuItem[] = SIGNATURE_IDS.map(
  (id) => MENU_ITEMS.find((item) => item.id === id)!,
).filter(Boolean);

export const BRAND_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Chutneys Made Daily',
    description:
      'Tamarind saunth with a clean sweet-sour bite, sharp mint-coriander pani, and fresh roasted jeera prepared for the evening rush.',
  },
  {
    number: '02',
    title: 'Plated to Order',
    description:
      'Golgappe stay crisp till they hit your hand. Aloo tikki comes off the iron tawa golden on both edges, never pre-sogged.',
  },
  {
    number: '03',
    title: 'Chaat to Hot Momos',
    description:
      'Start with raj kachori or dahi bhalla, then share butter pav bhaji, masala dosa, wok-tossed chowmein, or steamed momos.',
  },
  {
    number: '04',
    title: 'Proper Cool Finishes',
    description:
      'Wash down the chilli with cold frothy chaas, thick sweet lassi, warm gulab jamun, or saffron-soaked rasmalai.',
  },
] as const;

/**
 * Every gallery slot uses a distinct food photograph.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-spread',
    title: 'The Full Chaat Table',
    category: 'Counter Spread',
    caption:
      'Crisp puris, raj kachori, chole tikki, curd bowls and twin chutneys laid out for the evening crowd.',
    image: IMAGE_ASSETS.heroFeast,
    alt: 'Overhead spread of assorted Indian chaat dishes in brass bowls on dark stone',
    layoutSpan: 'wide',
  },
  {
    id: 'gallery-raj-kachori',
    title: 'Raj Kachori',
    category: 'House Chaat',
    caption:
      'Large crisp shell stuffed with cold dahi, sprouts, potatoes, sev and pomegranate seeds.',
    image: IMAGE_ASSETS.rajKachori,
    alt: 'Close-up photograph of a royal raj kachori chaat on cream stoneware',
    layoutSpan: 'tall',
  },
  {
    id: 'gallery-golgappe',
    title: 'Golgappe & Twin Pani',
    category: 'Pani Puri',
    caption:
      'Crisp hollow puris paired with chilled mint-green teekha pani and sweet tamarind water.',
    image: IMAGE_ASSETS.golgappe,
    alt: 'Golden golgappe pani puri on a brass platter with mint and tamarind waters',
    layoutSpan: 'standard',
  },
  {
    id: 'gallery-momos',
    title: 'Steamed Momos & Red Chutney',
    category: 'Momos',
    caption:
      'Hand-pleated hot dumplings paired with fiery red garlic-chilli dip.',
    image: IMAGE_ASSETS.steamedMomos,
    alt: 'Freshly steamed vegetable momos beside spicy red garlic-chilli chutney',
    layoutSpan: 'standard',
  },
  {
    id: 'gallery-pav-bhaji',
    title: 'Butter Pav Bhaji',
    category: 'Hot Tawa',
    caption:
      'Thick mashed bhaji topped with melting butter beside soft griddle-toasted pav.',
    image: IMAGE_ASSETS.pavBhaji,
    alt: 'Steaming buttered pav bhaji in a hammered copper bowl with toasted pav buns',
    layoutSpan: 'standard',
  },
  {
    id: 'gallery-dosa',
    title: 'Crisp Golden Dosa',
    category: 'South Indian',
    caption:
      'Rolled hot on banana leaf with tangy sambar and fresh coconut-tomato chutneys.',
    image: IMAGE_ASSETS.plainDosa,
    alt: 'Golden crispy plain dosa on a banana leaf with coconut chutney, tomato chutney and sambar',
    layoutSpan: 'wide',
  },
];
