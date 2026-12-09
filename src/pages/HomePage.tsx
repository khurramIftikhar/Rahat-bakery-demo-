import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Clock, Globe, MapPin, Plus } from 'lucide-react';
import {
  BRANCHES,
  CategoryId,
  formatPKR,
  HERO_IMAGE,
  ItemVariant,
  MENU_ITEMS,
  MenuItem,
  TasteProfile,
} from '../data/menuData';
import { PageRoute } from '../components/TopBar';
import { ConfirmedOrder } from '../components/CartDrawer';

interface HomePageProps {
  selectedBranchId: string;
  activeOrder: ConfirmedOrder | null;
  onNavigate: (page: PageRoute) => void;
  onJumpToCategory: (cat: CategoryId) => void;
  onJumpWithTaste: (taste: TasteProfile) => void;
  onOpenBag: () => void;
  onCustomizeItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, chosenVariant?: ItemVariant) => void;
}

const MEETHA_IDS = ['belgian-chocolate-cake', 'gulab-jamun', 'almond-biscuits'];
const NAMKEEN_IDS = ['one-bite-chicken-patties', 'zeera-biscuits', 'chicken-tikka-pizza'];

export function HomePage({
  selectedBranchId,
  activeOrder,
  onNavigate,
  onJumpToCategory,
  onJumpWithTaste,
  onOpenBag,
  onCustomizeItem,
  onQuickAdd,
}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [tasteSpotlight, setTasteSpotlight] = useState<'sweet' | 'savoury'>('sweet');

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const spotlightItems = useMemo(() => {
    const ids = tasteSpotlight === 'sweet' ? MEETHA_IDS : NAMKEEN_IDS;
    return ids
      .map((id) => MENU_ITEMS.find((item) => item.id === id))
      .filter((item): item is MenuItem => Boolean(item));
  }, [tasteSpotlight]);

  const signatureSpotlights: {
    title: string;
    subtitle: string;
    category: CategoryId;
    priceNote: string;
    image: string;
  }[] = [
    {
      title: 'Fresh Cream & Cheese Cakes',
      subtitle: 'Belgian Chocolate, Summer Fruit & Lemon Cheesecake',
      category: 'cakes',
      priceNote: 'From Rs. 890',
      image: '/src/assets/images/dish_summer_fruit_cake_1796817992004.jpg',
    },
    {
      title: 'Gulab Jamun & Pistachio Barfi',
      subtitle: 'Pure desi ghee mithai & orange-blossom baklava',
      category: 'mithai',
      priceNote: 'From Rs. 720',
      image: '/src/assets/images/dish_gulab_jamun_1796817990525.jpg',
    },
    {
      title: 'Heritage Almond Biscuits',
      subtitle: 'Roasted California almonds, nan khatai & cake rusk',
      category: 'biscuits',
      priceNote: 'From Rs. 350',
      image: '/src/assets/images/dish_almond_biscuits_1796817990663.jpg',
    },
    {
      title: '36-Layer Chicken Puff Patties',
      subtitle: 'One-Bite Patties, Shashlik Sticks & Zinger Burgers',
      category: 'snacks',
      priceNote: 'From Rs. 65',
      image: '/src/assets/images/dish_chicken_patties_1796817991562.jpg',
    },
  ];

  const featuredTeaBox = MENU_ITEMS.find((i) => i.id === 'cantt-celebration-box');

  return (
    <div className="bg-white">
      {/* 1. Editorial Storefront Hero + Interactive "Kuch Meetha / Kuch Namkeen" Dual-Mood Tasting Showcase */}
      <section className="bg-gradient-to-b from-[#FFF6D6] via-[#FFFDF5] to-white border-b border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-1">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#5C5349] font-medium">
                  <span className="text-[#C4161C] font-semibold">Lahore Cantt</span>
                  <span aria-hidden="true">·</span>
                  <span>Established 1950</span>
                  <span aria-hidden="true">·</span>
                  <span>40+ Outlets Worldwide</span>
                </div>

                {/* Signature Rahat Tagline Label in Editorial Display Font */}
                <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.03] text-balance">
                  <span className="block text-[#C4161C]">Kuch Meetha,</span>
                  <span className="block italic text-[#9A5D00] underline decoration-[#F5B700] decoration-4 underline-offset-8 mt-1">
                    Kuch Namkeen
                  </span>
                </h1>

                <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#1A1715] leading-snug pt-2 max-w-lg text-balance">
                  Seven decades of Lahore&rsquo;s finest bakes, mithai, and savouries.
                </p>

                <p className="text-sm sm:text-base text-[#5C5349] leading-relaxed max-w-lg">
                  From St. John Building in Rahat Market to kitchens across Punjab, KPK, North America, and the UAE—crafted fresh daily with honest butter, desi ghee, and Belgian cocoa.
                </p>
              </div>

              <div className="pt-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#C4161C] text-white text-sm font-semibold hover:bg-[#9E1116] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Order Online Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('cakes')}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#E6C256] bg-[#FFF8DC] text-[#1A1715] text-sm font-semibold hover:bg-[#FCEFB8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Design Custom Cake</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-[#EFE3C2] flex items-center justify-between gap-4 text-xs text-[#5C5349]">
                  <button
                    type="button"
                    onClick={() => onNavigate('outlets')}
                    className="inline-flex items-center gap-1.5 hover:text-[#C4161C] cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C4161C]" aria-hidden="true" />
                    <span>
                      Active Kitchen: <strong className="text-[#1A1715]">{activeBranch.area}</strong>
                    </span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#9A5D00]" aria-hidden="true" />
                    <span>{activeBranch.deliveryEta}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hero Photography + Interactive Tasting Spotlight */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full min-h-[260px] sm:min-h-[340px] flex-1 rounded-xl overflow-hidden border border-[#EBD89B] bg-[#FFF8E1]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Rahat Since 1950 bakery table spread with Belgian chocolate cake, golden chicken puff patties, and pistachio barfi"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center">
                    <span className="font-display text-3xl font-bold text-[#C4161C]">
                      Rahat Since 1950
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.1em] uppercase text-[#FDE047] font-medium">
                      Morning &amp; Evening Oven Batches
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
                      Belgian Ganache, Puff Patties &amp; Pista Barfi
                    </p>
                  </div>
                  {activeOrder ? (
                    <button
                      type="button"
                      onClick={onOpenBag}
                      className="px-4 py-2 rounded-lg bg-[#F5B700] text-[#1A1715] text-xs font-semibold hover:bg-[#E0A700] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Track Order #{activeOrder.orderNumber}
                    </button>
                  ) : (
                    featuredTeaBox && (
                      <button
                        type="button"
                        onClick={() => onCustomizeItem(featuredTeaBox)}
                        className="px-4 py-2 rounded-lg bg-[#F5B700] text-[#1A1715] text-xs font-semibold hover:bg-[#E0A700] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Cantt Family Box · Save Rs. 280
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Interactive Kuch Meetha / Kuch Namkeen Hero Tasting Switcher */}
              <div className="bg-white border border-[#EFE3C2] rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="inline-flex p-1 rounded-lg bg-[#FFF7D6] border border-[#ECCD72]"
                    role="tablist"
                    aria-label="Preview Kuch Meetha or Kuch Namkeen picks"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tasteSpotlight === 'sweet'}
                      onClick={() => setTasteSpotlight('sweet')}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tasteSpotlight === 'sweet'
                          ? 'bg-[#C4161C] text-white'
                          : 'text-[#5C5349] hover:text-[#1A1715]'
                      }`}
                    >
                      Kuch Meetha (Sweet)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tasteSpotlight === 'savoury'}
                      onClick={() => setTasteSpotlight('savoury')}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tasteSpotlight === 'savoury'
                          ? 'bg-[#C4161C] text-white'
                          : 'text-[#5C5349] hover:text-[#1A1715]'
                      }`}
                    >
                      Kuch Namkeen (Savoury)
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpWithTaste(tasteSpotlight)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C4161C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      Explore All {tasteSpotlight === 'sweet' ? 'Meetha' : 'Namkeen'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={tasteSpotlight}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                  >
                    {spotlightItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2 rounded-lg border border-[#EFE3C2] bg-[#FFFDF8] hover:border-[#D9B65B] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => onCustomizeItem(item)}
                          className="w-12 h-12 rounded-md overflow-hidden shrink-0 bg-[#FFF8DF] cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => onCustomizeItem(item)}
                            className="text-left block w-full text-xs font-semibold text-[#1A1715] hover:text-[#C4161C] truncate cursor-pointer"
                          >
                            {item.name}
                          </button>
                          <div className="text-[11px] font-semibold text-[#9A5D00] tabular-nums">
                            {formatPKR(item.variants[0].price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          aria-label={`Add ${item.name} to order bag`}
                          className="w-7 h-7 rounded-md bg-[#FFF4C7] text-[#C4161C] hover:bg-[#C4161C] hover:text-white transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip in Warm Butter Yellow & Crimson Accents */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border border-[#EDD78E] rounded-xl bg-[#FFF7D6] p-5 sm:p-6">
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#C4161C] tabular-nums">
                Est. 1950
              </div>
              <p className="text-xs text-[#4F473E]">
                Founded at St. John Building, Rahat Market, Lahore Cantt
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#C4161C] tabular-nums">
                40+ Outlets
              </div>
              <p className="text-xs text-[#4F473E]">
                Serving Punjab, KPK, Canada, the USA, and the UAE
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#C4161C] tabular-nums">
                30,000+ Daily
              </div>
              <p className="text-xs text-[#4F473E]">
                Guests served fresh bakes, mithai, and hot savouries every day
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#C4161C] tabular-nums">
                7 Counters
              </div>
              <p className="text-xs text-[#4F473E]">
                Cakes, biscuits, mithai, puff patties, fast food &amp; gift boxes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Collections (Crisp White Cards on Soft Sunlit Yellow Band) */}
      <section className="py-14 sm:py-16 bg-[#FFF9E6] border-b border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C4161C] mb-1.5">
                Explore Counters
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
                Signature Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4161C] hover:underline cursor-pointer"
            >
              <span>View All {MENU_ITEMS.length} Menu Items</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureSpotlights.map((spot) => (
              <button
                key={spot.title}
                type="button"
                onClick={() => onJumpToCategory(spot.category)}
                className="group text-left bg-white border border-[#EFE3C2] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#E5B842] flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF5D6]">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#9A5D00] font-semibold tabular-nums mb-1">
                      {spot.priceNote}
                    </div>
                    <h3 className="text-base font-semibold text-[#1A1715] group-hover:text-[#C4161C] transition-colors">
                      {spot.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#5C5349] leading-relaxed">
                      {spot.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4161C]">
                    <span>Order Counter</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dedicated Pages Directory Strip (Crisp White Canvas with Editorial Numbering) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Custom Cakes Teaser */}
          <div className="bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col hover:border-[#E5B842] transition-colors">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF8DF]">
              <img
                src="/src/assets/images/cake_belgian_chocolate_1796817345138.jpg"
                alt="Custom Wedding and Celebration Cakes at Rahat Since 1950"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A5D00] mb-1.5">
                  01. Wedding &amp; Milestone Atelier
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  Custom &amp; Tiered Celebration Cakes
                </h2>
                <p className="mt-2 text-sm text-[#5C5349] leading-relaxed">
                  Configure multi-tier wedding, Nikkah, birthday, and corporate cakes with live architectural preview, sponge pairings, and ribbon inscriptions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('cakes')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4161C] hover:underline cursor-pointer"
              >
                <span>Open Cake Configurator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Heritage Story Teaser */}
          <div className="bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col hover:border-[#E5B842] transition-colors">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF8DF]">
              <img
                src="/src/assets/images/items/marble_tea_cake.jpg"
                alt="Traditional Lahore bakery heritage since 1950"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A5D00] mb-1.5">
                  02. Since 1950 · Rahat Market
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  From Makori to Lahore Cantt
                </h2>
                <p className="mt-2 text-sm text-[#5C5349] leading-relaxed">
                  Read the founding chronicle of Muhammad Idrees Chaudhry and brothers, the 1977 trademark milestone, and three generations of baking craft.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('heritage')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4161C] hover:underline cursor-pointer"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Global Outlets & Franchise Teaser */}
          <div className="bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col hover:border-[#E5B842] transition-colors">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF8DF]">
              <img
                src="/src/assets/images/mithai_heritage_box_1796817345983.jpg"
                alt="Rahat Since 1950 outlets across Pakistan, Canada, USA, and UAE"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A5D00] mb-1.5 inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>03. Pakistan · Canada · USA · UAE</span>
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  Store Locator &amp; Franchising
                </h2>
                <p className="mt-2 text-sm text-[#5C5349] leading-relaxed">
                  Find Lahore, Punjab, KPK, Toronto, and Dubai branches, connect with our Cantt head office, or submit a franchise inquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4161C] hover:underline cursor-pointer"
              >
                <span>Explore Outlets &amp; Franchise</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
