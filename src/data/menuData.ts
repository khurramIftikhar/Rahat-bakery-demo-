export type CategoryId =
  | 'all'
  | 'cakes'
  | 'biscuits'
  | 'mithai'
  | 'snacks'
  | 'fast-food'
  | 'pastries'
  | 'boxes';

export type TasteProfile = 'all' | 'signature' | 'sweet' | 'savoury';

export interface ItemVariant {
  id: string;
  label: string;
  price: number;
  note?: string;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  subCategory: string;
  description: string;
  taste: 'sweet' | 'savoury';
  isSignature?: boolean;
  prepMinutes: number;
  image: string;
  variants: ItemVariant[];
  addons?: AddonOption[];
  allergenNote?: string;
  supportsCustomMessage?: boolean;
  savingsBadge?: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  area: string;
  region: 'Lahore' | 'Punjab & KPK' | 'International';
  address: string;
  hours: string;
  deliveryEta: string;
  phone: string;
  canOrderOnline: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface HeritageMilestone {
  year: string;
  title: string;
  summary: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_rahat_bakery_1796817345559.jpg';

export const BRAND_CONTACT = {
  headOffice: 'St. John Building (Rahat Market), Aziz Bhatti Road, Lahore Cantt, Pakistan',
  phones: ['+92 42 36652211', '+92 42 36672727', '+92 300 4383800'],
  email: 'info@rahatsince1950.com',
  ceo: 'Imran Idrees Chaudhry',
  founders: 'Muhammad Idrees Chaudhry & Brothers (Ghulam Nabi, Rehmatullah, Amiruddin & Kamaluddin)',
};

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    year: '1947',
    title: 'Journey from Makori to Lahore',
    summary:
      'Following partition, the founding family relocated from Makori to Lahore, carrying generations of confectionery craft and disciplined dairy-baking traditions.',
  },
  {
    year: '1950',
    title: 'First Doors Open at St. John Building',
    summary:
      'Muhammad Idrees Chaudhry and his brothers founded Rahat Bakery at St. John Building in Lahore Cantt—a corner that became known forever as Rahat Market.',
  },
  {
    year: '1977',
    title: 'Official Trademark & Citywide Recognition',
    summary:
      'Registered under Pakistan’s Trade Mark Act, Rahat became synonymous with flaky 36-layer chicken puff patties, roasted almond biscuits, and pure khoya mithai.',
  },
  {
    year: 'Today',
    title: '40+ Outlets Across Pakistan & Global Kitchens',
    summary:
      'Under CEO Imran Idrees Chaudhry, Rahat serves over 30,000 guests daily across Punjab, KPK, Canada, the United States, and the United Arab Emirates.',
  },
];

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'all',
    label: 'Full Kitchen Menu',
    shortLabel: 'All Menu',
    summary: 'Every heritage bake, savoury snack, mithai box, and hot kitchen classic.',
  },
  {
    id: 'cakes',
    label: 'Cakes & Celebration',
    shortLabel: 'Cakes',
    summary: 'Fresh cream, Belgian ganache, buttercream, cheese, and traditional tea cakes.',
  },
  {
    id: 'biscuits',
    label: 'Biscuits, Cookies & Rusks',
    shortLabel: 'Biscuits & Rusks',
    summary: 'Slow-baked almond biscuits, pistachio nan khatai, zeera cookies, and crisp cake rusks.',
  },
  {
    id: 'mithai',
    label: 'Mithai & Confectionery',
    shortLabel: 'Mithai & Sweets',
    summary: 'Pure desi ghee Pakistani mithai alongside pistachio baklava and artisanal halwajat.',
  },
  {
    id: 'snacks',
    label: 'Snacks, Patties & Savouries',
    shortLabel: 'Patties & Snacks',
    summary: 'Flaky 36-layer puff pastry patties, chicken shashlik sticks, samosas, and club sandwiches.',
  },
  {
    id: 'fast-food',
    label: 'Burgers, Pizzas & Kitchen',
    shortLabel: 'Fast Food',
    summary: 'Crispy zinger burgers, Lahore-style chicken tikka pizzas, and hot golden fried chicken.',
  },
  {
    id: 'pastries',
    label: 'Muffins, Scones & Pastries',
    shortLabel: 'Muffins & Pastries',
    summary: 'Daily counter slices, Belgian mousse cups, spiced banana muffins, and warm buttermilk scones.',
  },
  {
    id: 'boxes',
    label: 'Curated Gift & Tea Boxes',
    shortLabel: 'Gift & Tea Boxes',
    summary: 'Value-bundled tea-time assortments and Lahore celebration boxes ready for gifting.',
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'cantt',
    name: 'Rahat Market Cantt (Flagship & Head Office)',
    area: 'Lahore Cantt',
    region: 'Lahore',
    address: 'St. John Building, Rahat Market, Aziz Bhatti Road, Lahore Cantt',
    hours: '07:00 AM – 12:30 AM',
    deliveryEta: '35–45 min',
    phone: '+92 42 36652211',
    canOrderOnline: true,
  },
  {
    id: 'gulberg',
    name: 'Gulberg III Boulevard',
    area: 'Gulberg III',
    region: 'Lahore',
    address: 'Main Boulevard, Block D1, Gulberg III, Lahore',
    hours: '07:30 AM – 01:00 AM',
    deliveryEta: '40–50 min',
    phone: '+92 42 36672727',
    canOrderOnline: true,
  },
  {
    id: 'dha',
    name: 'DHA Phase 5 Commercial',
    area: 'DHA Phase 5',
    region: 'Lahore',
    address: 'Sector K Commercial Market, DHA Phase 5, Lahore',
    hours: '08:00 AM – 01:00 AM',
    deliveryEta: '35–45 min',
    phone: '+92 300 4383800',
    canOrderOnline: true,
  },
  {
    id: 'model-town',
    name: 'Model Town Link Road',
    area: 'Model Town',
    region: 'Lahore',
    address: 'C-Block Market, Link Road, Model Town, Lahore',
    hours: '07:30 AM – 12:30 AM',
    deliveryEta: '40–55 min',
    phone: '+92 42 35881950',
    canOrderOnline: true,
  },
  {
    id: 'nespak',
    name: 'Nespak Society Branch',
    area: 'Nespak Society',
    region: 'Lahore',
    address: 'Block D1, Sutlej Avenue, Nespak Housing Scheme, Lahore',
    hours: '08:00 AM – 12:30 AM',
    deliveryEta: '40–55 min',
    phone: '+92 42 35211950',
    canOrderOnline: true,
  },
  {
    id: 'islamabad',
    name: 'Islamabad F-7 Markaz Flagship',
    area: 'Islamabad',
    region: 'Punjab & KPK',
    address: 'Jinnah Super Market, Sector F-7, Islamabad',
    hours: '08:00 AM – 12:00 AM',
    deliveryEta: 'In-Store & Regional',
    phone: '+92 51 2651950',
    canOrderOnline: false,
  },
  {
    id: 'peshawar',
    name: 'Peshawar University Road',
    area: 'Peshawar',
    region: 'Punjab & KPK',
    address: 'Tehkal Bala, Main University Road, Peshawar, KPK',
    hours: '08:00 AM – 12:00 AM',
    deliveryEta: 'In-Store & Regional',
    phone: '+92 91 5841950',
    canOrderOnline: false,
  },
  {
    id: 'toronto',
    name: 'Toronto / Scarborough Flagship',
    area: 'Ontario, Canada',
    region: 'International',
    address: '69 Lebovic Ave, Scarborough, ON M1L 0H9, Canada',
    hours: '09:00 AM – 11:00 PM',
    deliveryEta: 'Canada Local & Pickup',
    phone: '+1 416 750 1950',
    canOrderOnline: false,
  },
  {
    id: 'dubai',
    name: 'Dubai Al Karama Outlet',
    area: 'Dubai, UAE',
    region: 'International',
    address: 'Al Karama Center, Sheikh Khalifa Bin Zayed St, Dubai, UAE',
    hours: '08:30 AM – 12:00 AM',
    deliveryEta: 'UAE Local & Pickup',
    phone: '+971 4 334 1950',
    canOrderOnline: false,
  },
];

const CAKE_ADDONS: AddonOption[] = [
  { id: 'candle-gold', label: 'Gold Taper Candle Set', price: 180 },
  { id: 'ribbon-box', label: 'Heritage Keepsake Gift Ribbon', price: 150 },
  { id: 'chocolate-plaque', label: 'Hand-Piped Dark Chocolate Plaque', price: 220 },
];

const SNACK_ADDONS: AddonOption[] = [
  { id: 'mint-chutney', label: 'Extra Mint & Tamarind Chutney', price: 60 },
  { id: 'garlic-dip', label: 'Roasted Garlic Mayo Dip', price: 80 },
];

export const MENU_ITEMS: MenuItem[] = [
  // ================= CAKES =================
  {
    id: 'belgian-chocolate-cake',
    name: 'Belgian Chocolate Fresh Cream Cake',
    category: 'cakes',
    subCategory: 'Fresh Cream Cakes',
    description:
      'Three-layer cocoa sponge folded with whipped Belgian chocolate cream, dark ganache mirror glaze, and roasted almonds.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 25,
    image: '/src/assets/images/cake_belgian_chocolate_1796817345138.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs, almonds',
    variants: [
      { id: '1lb', label: '1 LB', price: 1850, note: 'Serves 4–6' },
      { id: '2lb', label: '2 LB', price: 3450, note: 'Serves 8–12' },
      { id: '3lb', label: '3 LB', price: 4950, note: 'Serves 14–18' },
    ],
    addons: CAKE_ADDONS,
  },
  {
    id: 'honey-cream-cake',
    name: 'Rahat Honey & Gold Leaf Truffle Cake',
    category: 'cakes',
    subCategory: 'Fresh Cream Cakes',
    description:
      'Caramelized wildflower honey & dark cocoa sponge glazed in mirror chocolate with delicate gold leaf and fresh berries.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 25,
    image: '/src/assets/images/items/honey_truffle_cake.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '1lb', label: '1 LB', price: 2000, note: 'Serves 4–6' },
      { id: '2lb', label: '2 LB', price: 3800, note: 'Serves 8–12' },
    ],
    addons: CAKE_ADDONS,
  },
  {
    id: 'summer-fruit-cake',
    name: 'Summer Fruit Fresh Cream Cake',
    category: 'cakes',
    subCategory: 'Fresh Cream Cakes',
    description:
      'Feather-light vanilla sponge layered with chilled dairy cream, pineapple compote, kiwi, berries, and glazed seasonal fruit.',
    taste: 'sweet',
    prepMinutes: 25,
    image: '/src/assets/images/dish_summer_fruit_cake_1796817992004.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '1lb', label: '1 LB', price: 1750, note: 'Serves 4–6' },
      { id: '2lb', label: '2 LB', price: 3300, note: 'Serves 8–12' },
    ],
    addons: CAKE_ADDONS,
  },
  {
    id: 'lemon-cheese-cake',
    name: 'Lemon Cheese Cake',
    category: 'cakes',
    subCategory: 'Cheese Cakes',
    description:
      'Velvety baked cream cheese filling on a spiced butter biscuit base, finished with bright lemon curd and berries.',
    taste: 'sweet',
    prepMinutes: 20,
    image: '/src/assets/images/items/lemon_cheesecake.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '1lb', label: '1 LB', price: 2000, note: 'Serves 4–6' },
      { id: '2lb', label: '2 LB', price: 3750, note: 'Serves 8–10' },
    ],
    addons: CAKE_ADDONS,
  },
  {
    id: 'marble-tea-cake',
    name: 'Classic Marble Dry Tea Cake',
    category: 'cakes',
    subCategory: 'Dry Cakes',
    description:
      'Swirled pure butter vanilla and Dutch-process cocoa pound loaf, baked crisp-edged for afternoon chai service.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/marble_tea_cake.jpg',
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '500g', label: '500g Loaf', price: 890 },
      { id: '1kg', label: '1 KG Family', price: 1680 },
    ],
  },

  // ================= BISCUITS & RUSKS =================
  {
    id: 'almond-biscuits',
    name: 'Heritage Almond Biscuits',
    category: 'biscuits',
    subCategory: 'Special Cookies',
    description:
      'Lahore Cantt signature since 1950: crisp golden butter shortbread crowned with roasted sliced almonds and sugar crystals.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 10,
    image: '/src/assets/images/dish_almond_biscuits_1796817990663.jpg',
    allergenNote: 'Contains dairy, gluten, almonds',
    variants: [
      { id: '500g', label: '500g Box', price: 590 },
      { id: '1kg', label: '1 KG Tin / Box', price: 1090 },
    ],
  },
  {
    id: 'pistachio-nan-khatai',
    name: 'Pistachio & Cardamom Nan Khatai',
    category: 'biscuits',
    subCategory: 'Traditional Bakery',
    description:
      'Crumbly clarified-butter shortbread scented with freshly ground green cardamom and pressed with roasted green pistachios.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 10,
    image: '/src/assets/images/items/pistachio_nankhatai.jpg',
    allergenNote: 'Contains dairy, gluten, pistachios',
    variants: [
      { id: '500g', label: '500g Box', price: 540 },
      { id: '1kg', label: '1 KG Box', price: 980 },
    ],
  },
  {
    id: 'cake-rusk',
    name: 'Twice-Baked Golden Cake Rusk',
    category: 'biscuits',
    subCategory: 'Rusks',
    description:
      'Sponge loaf slices slowly toasted in deck ovens until caramelized, crisp, and ideal for dipping into cardamom doodh patti.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/cake_rusk.jpg',
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '500g', label: '500g Pack', price: 350 },
      { id: '1kg', label: '1 KG Pack', price: 599 },
    ],
  },
  {
    id: 'black-currant-biscuits',
    name: 'Black Currant Butter Biscuits',
    category: 'biscuits',
    subCategory: 'Special Cookies',
    description:
      'Delicate melt-in-the-mouth butter cookies studded with tart sun-dried black currants for balanced sweetness.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/black_currant_biscuits.jpg',
    allergenNote: 'Contains dairy, gluten',
    variants: [
      { id: '500g', label: '500g Box', price: 420 },
      { id: '1kg', label: '1 KG Box', price: 790 },
    ],
  },
  {
    id: 'zeera-biscuits',
    name: 'Roasted Zeera (Cumin) Biscuits',
    category: 'biscuits',
    subCategory: 'Savoury Cookies',
    description:
      'Flaky salted butter cookies baked with whole toasted cumin seeds—a crisp savoury companion to evening tea.',
    taste: 'savoury',
    prepMinutes: 10,
    image: '/src/assets/images/items/zeera_biscuits.jpg',
    allergenNote: 'Contains dairy, gluten',
    variants: [
      { id: '500g', label: '500g Box', price: 410 },
      { id: '1kg', label: '1 KG Box', price: 750 },
    ],
  },

  // ================= MITHAI & CONFECTIONERY =================
  {
    id: 'royal-mithai-assortment',
    name: 'Rahat Royal Desi Ghee Mithai Box',
    category: 'mithai',
    subCategory: 'Pakistani & Indian Sweets',
    description:
      'Curated gift box of rosewater gulab jamun, hand-cut pistachio barfi with silver leaf, and saffron motichoor ladoo.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 15,
    image: '/src/assets/images/mithai_heritage_box_1796817345983.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, pistachios, almonds',
    variants: [
      { id: '500g', label: '500g Box', price: 890 },
      { id: '1kg', label: '1 KG Box', price: 1650 },
      { id: '2kg', label: '2 KG Box', price: 3150 },
    ],
  },
  {
    id: 'warm-gulab-jamun',
    name: 'Warm Rosewater Gulab Jamun',
    category: 'mithai',
    subCategory: 'Pakistani & Indian Sweets',
    description:
      'Soft khoya dumplings simmered to deep amber and steeped in cardamom-saffron sugar syrup, finished with slivered pistachios.',
    taste: 'sweet',
    prepMinutes: 15,
    image: '/src/assets/images/dish_gulab_jamun_1796817990525.jpg',
    allergenNote: 'Contains dairy, gluten, pistachios',
    variants: [
      { id: '500g', label: '500g (10 pcs)', price: 720 },
      { id: '1kg', label: '1 KG (20 pcs)', price: 1380 },
    ],
  },
  {
    id: 'pista-badam-barfi',
    name: 'Pista & Badam Khoya Barfi',
    category: 'mithai',
    subCategory: 'Pakistani & Indian Sweets',
    description:
      'Slow-reduced buffalo milk fudge pressed with green Iranian pistachios, rose petals, and edible silver leaf.',
    taste: 'sweet',
    prepMinutes: 15,
    image: '/src/assets/images/items/pista_barfi.jpg',
    allergenNote: 'Contains dairy, pistachios, almonds',
    variants: [
      { id: '500g', label: '500g Box', price: 850 },
      { id: '1kg', label: '1 KG Box', price: 1590 },
    ],
  },
  {
    id: 'arabian-baklava-tray',
    name: 'Arabian Pistachio Baklava Assortment',
    category: 'mithai',
    subCategory: 'Arabian & Turkish Sweets',
    description:
      'Crisp buttered phyllo diamonds packed with crushed green pistachios and lightly glazed in orange blossom syrup.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 15,
    image: '/src/assets/images/items/arabian_baklava.jpg',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, pistachios',
    variants: [
      { id: '500g', label: '500g Tray', price: 1450 },
      { id: '1kg', label: '1 KG Box', price: 2750 },
    ],
  },

  // ================= SNACKS & PATTIES =================
  {
    id: 'one-bite-chicken-patties',
    name: 'One Bite Chicken Puff Patties',
    category: 'snacks',
    subCategory: 'Patties & Pies',
    description:
      'Our famed bite-sized 36-layer flaky puff pastry filled with peppery roasted pulled chicken and creamy béchamel.',
    taste: 'savoury',
    isSignature: true,
    prepMinutes: 15,
    image: '/src/assets/images/dish_chicken_patties_1796817991562.jpg',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'single', label: '1 Piece', price: 65 },
      { id: 'box-6', label: 'Box of 6', price: 390 },
      { id: 'box-12', label: 'Box of 12', price: 760 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'large-chicken-patties',
    name: 'Classic Large Chicken Patties',
    category: 'snacks',
    subCategory: 'Patties & Pies',
    description:
      'Generously portioned golden puff pastry pocket studded with nigella seeds and stuffed with slow-cooked chicken.',
    taste: 'savoury',
    prepMinutes: 15,
    image: '/src/assets/images/items/large_patties.jpg',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'single', label: '1 Piece', price: 120 },
      { id: 'box-4', label: 'Box of 4', price: 470 },
      { id: 'box-8', label: 'Box of 8', price: 920 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'chicken-anda-roll',
    name: 'Crispy Qeema Samosas & Chicken Rolls',
    category: 'snacks',
    subCategory: 'Rolls & Samosas',
    description:
      'Crisp golden bakery samosas and rolls served hot with house mint-coriander chutney.',
    taste: 'savoury',
    prepMinutes: 15,
    image: '/src/assets/images/items/samosas_rolls.jpg',
    allergenNote: 'Contains gluten, eggs',
    variants: [
      { id: '2pcs', label: '2 Pieces', price: 220 },
      { id: '6pcs', label: 'Box of 6', price: 620 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'rahat-club-sandwich',
    name: 'Rahat Heritage Club Sandwich',
    category: 'snacks',
    subCategory: 'Burgers & Sandwiches',
    description:
      'Triple-decker toasted milk bread layered with roast chicken, cheddar, crisp greens, and seasoned golden fries.',
    taste: 'savoury',
    prepMinutes: 20,
    image: '/src/assets/images/items/club_sandwich.jpg',
    allergenNote: 'Contains gluten, dairy, eggs',
    variants: [
      { id: 'regular', label: '4-Piece Club + Fries', price: 580 },
      { id: 'panini', label: 'Panini Upgrade', price: 680 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'chicken-shashlik-sticks',
    name: 'Chicken Shashlik Sticks',
    category: 'snacks',
    subCategory: "Rahat's Special",
    description:
      'Char-grilled tender chicken skewers glazed in spiced shashlik reduction with sweet bell peppers and mint dip.',
    taste: 'savoury',
    isSignature: true,
    prepMinutes: 20,
    image: '/src/assets/images/items/chicken_shashlik.jpg',
    allergenNote: 'Contains soy',
    variants: [
      { id: '2pcs', label: '2 Sticks', price: 340 },
      { id: '4pcs', label: '4 Sticks', price: 650 },
    ],
    addons: SNACK_ADDONS,
  },

  // ================= FAST FOOD =================
  {
    id: 'rahat-special-bbq-burger',
    name: 'Crispy Zinger Burger',
    category: 'fast-food',
    subCategory: 'Burgers',
    description:
      'Buttermilk-brined crispy chicken thigh fillet layered with melted cheddar, crisp iceberg, and signature sauce in a toasted brioche bun.',
    taste: 'savoury',
    isSignature: true,
    prepMinutes: 20,
    image: '/src/assets/images/dish_zinger_burger_1796817991567.jpg',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'single', label: 'Burger Only', price: 420 },
      { id: 'meal', label: 'Burger + Fries', price: 560 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'chicken-tikka-pizza',
    name: 'Lahori Chicken Tikka Pan Pizza',
    category: 'fast-food',
    subCategory: 'Artisan Pizzas',
    description:
      'Hand-stretched cast-iron pan crust topped with smoky charcoal chicken tikka chunks, red onions, mozzarella, and fresh cilantro.',
    taste: 'savoury',
    isSignature: true,
    prepMinutes: 25,
    image: '/src/assets/images/dish_tikka_pizza_1796817992029.jpg',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'small', label: 'Small (7")', price: 650 },
      { id: 'medium', label: 'Regular (10")', price: 1090 },
      { id: 'large', label: 'Large (13")', price: 1490 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'crispy-fried-chicken',
    name: 'Golden Crispy Fried Chicken',
    category: 'fast-food',
    subCategory: 'Fried Chicken',
    description:
      'Signature spiced crunch-coated chicken fried to order—juicy inside with crisp herb seasoning and garlic mayo dip.',
    taste: 'savoury',
    prepMinutes: 20,
    image: '/src/assets/images/items/fried_chicken.jpg',
    allergenNote: 'Contains gluten',
    variants: [
      { id: '1pc', label: '1 Pc + Roll', price: 220 },
      { id: '3pc', label: '3 Pieces', price: 540 },
      { id: '9pc', label: '9 Pc Bucket', price: 1390 },
    ],
    addons: SNACK_ADDONS,
  },
  {
    id: 'rahat-zinger-tikka-duo',
    name: 'Zinger Burger & Tikka Slice Combo',
    category: 'fast-food',
    subCategory: 'Kitchen Combos',
    description:
      'Our best-selling evening platter pairing a full Crispy Zinger Burger with an artisan slice of Lahori Chicken Tikka pizza.',
    taste: 'savoury',
    prepMinutes: 25,
    image: '/src/assets/images/fastfood_zinger_pizza_1796817346906.jpg',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'combo-1', label: 'Burger + Slice', price: 790 },
      { id: 'combo-pizza', label: 'Burger + 10" Pizza', price: 1290 },
    ],
    addons: SNACK_ADDONS,
  },

  // ================= MUFFINS, SCONES & PASTRIES =================
  {
    id: 'banana-walnut-muffins',
    name: 'Spiced Banana Walnut Muffins',
    category: 'pastries',
    subCategory: 'Muffins & Scones',
    description:
      'Tender dome-topped bakery muffins baked fresh every morning with ripe bananas, brown sugar, and crushed walnuts.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/banana_muffins.jpg',
    allergenNote: 'Contains gluten, dairy, eggs, walnuts',
    variants: [
      { id: 'single', label: 'Single Muffin', price: 75 },
      { id: 'box-6', label: 'Box of 6', price: 420 },
    ],
  },
  {
    id: 'buttermilk-scones',
    name: 'Warm Buttermilk Tea Scones',
    category: 'pastries',
    subCategory: 'Muffins & Scones',
    description:
      'Flaky traditional tea scones brushed with egg wash and lightly dusted with sugar, served with whipped butter.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/buttermilk_scones.jpg',
    allergenNote: 'Contains gluten, dairy, eggs',
    variants: [
      { id: 'single', label: 'Single Scone', price: 60 },
      { id: 'box-6', label: 'Box of 6', price: 340 },
    ],
  },
  {
    id: 'chocolate-mousse-cup',
    name: 'Dark Chocolate Mousse Cup',
    category: 'pastries',
    subCategory: 'Desserts & Mousses',
    description:
      'Whipped dark cocoa mousse layered in a tasting glass with Chantilly cream and Belgian chocolate curls.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 10,
    image: '/src/assets/images/items/chocolate_mousse.jpg',
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '1cup', label: 'Single Cup', price: 320 },
      { id: '4pack', label: 'Pack of 4', price: 1220 },
    ],
  },
  {
    id: 'pineapple-slice-pastry',
    name: 'Classic Pineapple Slice Pastry',
    category: 'pastries',
    subCategory: 'Slice Pastries',
    description:
      'Nostalgic Rahat counter favorite: chilled vanilla sponge ribboned with whipped cream, diced pineapple, and maraschino cherry.',
    taste: 'sweet',
    prepMinutes: 10,
    image: '/src/assets/images/items/pineapple_pastry.jpg',
    allergenNote: 'Contains dairy, gluten, eggs',
    variants: [
      { id: '1slice', label: 'Single Slice', price: 240 },
      { id: '4slices', label: 'Box of 4', price: 920 },
    ],
  },

  // ================= CURATED GIFT & TEA BOXES =================
  {
    id: 'lahore-afternoon-tea-box',
    name: 'Lahore Afternoon Tea Box',
    category: 'boxes',
    subCategory: 'Curated Bundles',
    description:
      'Includes 6 One-Bite Chicken Puff Patties, 500g Heritage Almond Biscuits, and 500g Twice-Baked Cake Rusk for effortless chai hosting.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 15,
    image: '/src/assets/images/biscuits_almond_rusk_1796817346687.jpg',
    savingsBadge: 'Save Rs. 140',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs, almonds',
    variants: [
      { id: 'tea-standard', label: 'Standard Tea Box', price: 1190, note: 'Serves 4–6' },
      { id: 'tea-grand', label: 'Grand Host Box', price: 2150, note: 'Double portions' },
    ],
  },
  {
    id: 'cantt-celebration-box',
    name: 'Cantt Family Celebration Box',
    category: 'boxes',
    subCategory: 'Gift Assortment',
    description:
      '1 LB Belgian Chocolate Cake paired with 500g Royal Desi Ghee Mithai Box and 6 One-Bite Chicken Patties.',
    taste: 'sweet',
    isSignature: true,
    prepMinutes: 25,
    image: '/src/assets/images/hero_rahat_bakery_1796817345559.jpg',
    savingsBadge: 'Save Rs. 280',
    supportsCustomMessage: true,
    allergenNote: 'Contains dairy, gluten, eggs, nuts',
    variants: [
      { id: 'celebration-1', label: 'Family Box', price: 2850, note: 'Save Rs. 280' },
      { id: 'celebration-2', label: '2 LB Upgrade Box', price: 4350, note: 'Save Rs. 380' },
    ],
    addons: CAKE_ADDONS,
  },
  {
    id: 'evening-kitchen-feast',
    name: 'Evening Kitchen Feast Bundle',
    category: 'boxes',
    subCategory: 'Hot Kitchen Combo',
    description:
      '2 Crispy Zinger Burgers, 1 Regular 10" Lahori Chicken Tikka Pizza, and 3 Pieces Golden Crispy Fried Chicken with dips.',
    taste: 'savoury',
    prepMinutes: 25,
    image: '/src/assets/images/fastfood_fried_chicken_pizza_1796817687036.jpg',
    savingsBadge: 'Save Rs. 220',
    allergenNote: 'Contains gluten, dairy',
    variants: [
      { id: 'feast-4', label: 'Feast for 4', price: 2250, note: 'Save Rs. 220' },
      { id: 'feast-6', label: 'Large Pizza Upgrade', price: 2650, note: '13" Pizza' },
    ],
    addons: SNACK_ADDONS,
  },
];

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
