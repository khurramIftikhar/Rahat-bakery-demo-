import { useState } from 'react';
import { ArrowRight, Clock, Globe, MapPin } from 'lucide-react';
import {
  BRANCHES,
  CategoryId,
  HERO_IMAGE,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { PageRoute } from '../components/TopBar';
import { ConfirmedOrder } from '../components/CartDrawer';

interface HomePageProps {
  selectedBranchId: string;
  activeOrder: ConfirmedOrder | null;
  onNavigate: (page: PageRoute) => void;
  onJumpToCategory: (cat: CategoryId) => void;
  onOpenBag: () => void;
  onCustomizeItem: (item: MenuItem) => void;
}

export function HomePage({
  selectedBranchId,
  activeOrder,
  onNavigate,
  onJumpToCategory,
  onOpenBag,
  onCustomizeItem,
}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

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
    <div>
      {/* 1. Editorial Storefront Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#635B52] font-medium">
                <span className="text-[#9A6B2F] font-semibold">Lahore Cantt</span>
                <span aria-hidden="true">·</span>
                <span>Established 1950</span>
                <span aria-hidden="true">·</span>
                <span>40+ Outlets Worldwide</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#1A1715] leading-[1.06] text-balance">
                Seven decades of Lahore&rsquo;s finest bakes, mithai, and savouries.
              </h1>

              <p className="text-base text-[#635B52] leading-relaxed max-w-lg">
                From St. John Building in Rahat Market to kitchens across Punjab, KPK, North America, and the UAE—crafted fresh daily with honest butter, desi ghee, and Belgian cocoa.
              </p>
            </div>

            <div className="pt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#213328] text-[#FAF9F6] text-sm font-semibold hover:bg-[#19271F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order Online Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('cakes')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#DCD6CA] bg-white text-[#1A1715] text-sm font-semibold hover:bg-[#F3F0EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Design Custom Cake</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#E7E4DD] flex items-center justify-between gap-4 text-xs text-[#635B52]">
                <button
                  type="button"
                  onClick={() => onNavigate('outlets')}
                  className="inline-flex items-center gap-1.5 hover:text-[#1A1715] cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                  <span>
                    Active Kitchen: <strong className="text-[#1A1715]">{activeBranch.area}</strong>
                  </span>
                </button>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                  <span>{activeBranch.deliveryEta}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E7E4DD] bg-[#F3F0EA]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Rahat Since 1950 bakery table spread with Belgian chocolate cake, golden chicken puff patties, and pistachio barfi"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center">
                  <span className="font-display text-3xl font-bold text-[#1A1715]">
                    Rahat Since 1950
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.1em] uppercase text-[#FAF9F6]/80 font-medium">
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
                    className="px-4 py-2 rounded-lg bg-[#FAF9F6] text-[#1A1715] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Track Order #{activeOrder.orderNumber}
                  </button>
                ) : (
                  featuredTeaBox && (
                    <button
                      type="button"
                      onClick={() => onCustomizeItem(featuredTeaBox)}
                      className="px-4 py-2 rounded-lg bg-[#FAF9F6] text-[#1A1715] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Cantt Family Box · Save Rs. 280
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border border-[#E7E4DD] rounded-xl bg-white p-5 sm:p-6">
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
              Est. 1950
            </div>
            <p className="text-xs text-[#635B52]">
              Founded at St. John Building, Rahat Market, Lahore Cantt
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
              40+ Outlets
            </div>
            <p className="text-xs text-[#635B52]">
              Serving Punjab, KPK, Canada, the USA, and the UAE
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
              30,000+ Daily
            </div>
            <p className="text-xs text-[#635B52]">
              Guests served fresh bakes, mithai, and hot savouries every day
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
              7 Counters
            </div>
            <p className="text-xs text-[#635B52]">
              Cakes, biscuits, mithai, puff patties, fast food &amp; gift boxes
            </p>
          </div>
        </div>
      </section>

      {/* 2. Signature Collections (Links to /menu) */}
      <section className="py-14 sm:py-16 bg-[#F3F0EA] border-t border-[#E7E4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A6B2F] mb-1.5">
                Explore Counters
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
                Signature Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#213328] hover:underline cursor-pointer"
            >
              <span>View All 29 Menu Items</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureSpotlights.map((spot) => (
              <button
                key={spot.title}
                type="button"
                onClick={() => onJumpToCategory(spot.category)}
                className="group text-left bg-white border border-[#E7E4DD] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7E0D3]">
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
                    <div className="text-xs text-[#9A6B2F] font-semibold tabular-nums mb-1">
                      {spot.priceNote}
                    </div>
                    <h3 className="text-base font-semibold text-[#1A1715] group-hover:text-[#9A6B2F] transition-colors">
                      {spot.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#635B52] leading-relaxed">
                      {spot.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#213328]">
                    <span>Order Counter</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dedicated Pages Directory Strip (Custom Cakes, Heritage, Global Outlets) */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] border-t border-[#E7E4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Custom Cakes Teaser */}
          <div className="bg-white border border-[#E7E4DD] rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F0EA]">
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
                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#9A6B2F] mb-1.5">
                  Wedding &amp; Milestone Atelier
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  Custom &amp; Tiered Celebration Cakes
                </h2>
                <p className="mt-2 text-sm text-[#635B52] leading-relaxed">
                  Configure multi-tier wedding, Nikkah, birthday, and corporate cakes with live pricing, sponge pairings, and ribbon inscriptions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('cakes')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#213328] hover:underline cursor-pointer"
              >
                <span>Open Cake Configurator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Heritage Story Teaser */}
          <div className="bg-white border border-[#E7E4DD] rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F0EA]">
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
                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#9A6B2F] mb-1.5">
                  Since 1950 · Rahat Market
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  From Makori to Lahore Cantt
                </h2>
                <p className="mt-2 text-sm text-[#635B52] leading-relaxed">
                  Read the founding chronicle of Muhammad Idrees Chaudhry and brothers, the 1977 trademark milestone, and three generations of baking craft.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('heritage')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#213328] hover:underline cursor-pointer"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Global Outlets & Franchise Teaser */}
          <div className="bg-white border border-[#E7E4DD] rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F0EA]">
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
                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#9A6B2F] mb-1.5 inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pakistan · Canada · USA · UAE</span>
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715]">
                  Store Locator &amp; Franchising
                </h2>
                <p className="mt-2 text-sm text-[#635B52] leading-relaxed">
                  Find Lahore, Punjab, KPK, Toronto, and Dubai branches, connect with our Cantt head office, or submit a franchise inquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#213328] hover:underline cursor-pointer"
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
