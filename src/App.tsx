import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, MapPin, ShoppingBag } from 'lucide-react';
import {
  BRANCHES,
  CategoryId,
  formatPKR,
  HERO_IMAGE,
  ItemVariant,
  MENU_ITEMS,
  MenuItem,
  TasteProfile,
} from './data/menuData';
import { TopBar } from './components/TopBar';
import { MenuSection, OrderMode } from './components/MenuSection';
import { ConfiguredCartSelection, ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem, ConfirmedOrder } from './components/CartDrawer';

const STORAGE_KEYS = {
  bag: 'rahat_1950_bag_v1',
  favourites: 'rahat_1950_favs_v1',
  branch: 'rahat_1950_branch_v1',
  mode: 'rahat_1950_mode_v1',
  order: 'rahat_1950_active_order_v1',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [tasteFilter, setTasteFilter] = useState<TasteProfile>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [orderMode, setOrderMode] = useState<OrderMode>(() =>
    readJsonStorage<OrderMode>(STORAGE_KEYS.mode, 'delivery')
  );
  const [selectedBranchId, setSelectedBranchId] = useState<string>(() =>
    readJsonStorage<string>(STORAGE_KEYS.branch, BRANCHES[0].id)
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.favourites, [
      'belgian-chocolate-cake',
      'almond-biscuits',
    ])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readJsonStorage<CartItem[]>(STORAGE_KEYS.bag, [])
  );
  const [activeOrder, setActiveOrder] = useState<ConfirmedOrder | null>(() =>
    readJsonStorage<ConfirmedOrder | null>(STORAGE_KEYS.order, null)
  );

  const [customizingState, setCustomizingState] = useState<{
    item: MenuItem;
    initialVariantId?: string;
  } | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.branch, JSON.stringify(selectedBranchId));
  }, [selectedBranchId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mode, JSON.stringify(orderMode));
  }, [orderMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.order, JSON.stringify(activeOrder));
  }, [activeOrder]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const bagSubtotal = useMemo(
    () =>
      cart.reduce((sum, entry) => {
        const addonSum = entry.addons.reduce((a, b) => a + b.price, 0);
        return sum + (entry.variant.price + addonSum) * entry.quantity;
      }, 0),
    [cart]
  );

  const itemQuantitiesInBag = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cart) {
      map[entry.item.id] = (map[entry.item.id] ?? 0) + entry.quantity;
    }
    return map;
  }, [cart]);

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addSelectionToCart = (selection: ConfiguredCartSelection) => {
    const addonKey = selection.addons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${selection.item.id}::${selection.variant.id}::${addonKey}::${selection.customMessage}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey
            ? { ...c, quantity: c.quantity + selection.quantity }
            : c
        );
      }
      return [...prev, { cartKey, ...selection }];
    });

    setToastMessage(`Added ${selection.item.name} (${selection.variant.label})`);
  };

  const handleQuickAdd = (item: MenuItem, chosenVariant?: ItemVariant) => {
    addSelectionToCart({
      item,
      variant: chosenVariant ?? item.variants[0],
      addons: [],
      quantity: 1,
      customMessage: '',
    });
  };

  const handleQuickAddById = (itemId: string) => {
    const found = MENU_ITEMS.find((m) => m.id === itemId);
    if (found) handleQuickAdd(found);
  };

  const handleUpdateCartQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const handleClearBag = () => {
    setCart([]);
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    setActiveOrder(order);
    setCart([]);
  };

  const handleAdvanceOrderStage = () => {
    setActiveOrder((prev) =>
      prev && prev.stage < 2
        ? { ...prev, stage: (prev.stage + 1) as 0 | 1 | 2 }
        : prev
    );
  };

  const handleStartNewOrder = () => {
    setActiveOrder(null);
  };

  const jumpToCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setTasteFilter('all');
    if (showSavedOnly) setShowSavedOnly(false);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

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

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1715]">
      <TopBar
        bagCount={bagCount}
        bagSubtotal={bagSubtotal}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Storefront Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs text-[#635B52] font-medium">
                  <span className="text-[#9A6B2F] font-semibold">Lahore Cantt</span>
                  <span aria-hidden="true">·</span>
                  <span>Established 1950</span>
                  <span aria-hidden="true">·</span>
                  <span>Online Order Portal</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#1A1715] leading-[1.06] text-balance">
                  Seven decades of Lahore&rsquo;s finest bakes, mithai, and savouries.
                </h1>

                <p className="text-base text-[#635B52] leading-relaxed max-w-lg">
                  From Rahat Market&rsquo;s iconic Almond Biscuits and 36-layer chicken puff patties to Belgian fresh cream celebration cakes—baked fresh throughout the day and delivered warm.
                </p>
              </div>

              <div className="pt-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#213328] text-[#FAF9F6] text-sm font-semibold hover:bg-[#19271F] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('boxes')}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#DCD6CA] bg-white text-[#1A1715] text-sm font-semibold hover:bg-[#F3F0EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Gift &amp; Tea Boxes</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E7E4DD] flex items-center justify-between gap-4 text-xs text-[#635B52]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                    <span>
                      Active Kitchen: <strong className="text-[#1A1715]">{activeBranch.area}</strong>
                    </span>
                  </span>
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
                    <span className="mt-2 text-sm text-[#635B52]">
                      St. John Building, Rahat Market, Lahore Cantt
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
                  <button
                    type="button"
                    onClick={() => setIsBagOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#FAF9F6] text-[#1A1715] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {activeOrder
                      ? `Track Order #${activeOrder.orderNumber}`
                      : 'Free Delivery Over Rs. 2,500'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip Below Split Hero */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border border-[#E7E4DD] rounded-xl bg-white p-5 sm:p-6">
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
                Est. 1950
              </div>
              <p className="text-xs text-[#635B52]">
                Original St. John Building bakery heritage in Lahore Cantt
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
                7 Kitchen Counters
              </div>
              <p className="text-xs text-[#635B52]">
                Cakes, biscuits, mithai, puff patties, pizzas, pastries &amp; gift boxes
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
                Pure Desi Ghee
              </div>
              <p className="text-xs text-[#635B52]">
                Small-batch barfi, gulab jamun, and cardamom nan khatai
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold text-[#1A1715] tabular-nums">
                35–45 Mins
              </div>
              <p className="text-xs text-[#635B52]">
                Direct branch dispatch across Cantt, Gulberg, DHA &amp; Model Town
              </p>
            </div>
          </div>
        </section>

        {/* 2. Curated Category Spotlights */}
        <section id="signatures" className="py-12 sm:py-16 bg-[#F3F0EA] border-t border-[#E7E4DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A6B2F] mb-1.5">
                  Crafted Daily
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
                  Signature Collections
                </h2>
              </div>
              <p className="text-sm text-[#635B52] max-w-md">
                Select any collection below to jump straight to that counter in the online ordering menu.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {signatureSpotlights.map((spot) => (
                <button
                  key={spot.title}
                  type="button"
                  onClick={() => jumpToCategory(spot.category)}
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
                      <span>Browse Counter</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Full Interactive Menu Explorer */}
        <MenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          tasteFilter={tasteFilter}
          onSelectTaste={setTasteFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showSavedOnly={showSavedOnly}
          onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
          favourites={favourites}
          onToggleFavourite={toggleFavourite}
          orderMode={orderMode}
          onOrderModeChange={setOrderMode}
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          itemQuantitiesInBag={itemQuantitiesInBag}
          onQuickAdd={handleQuickAdd}
          onCustomizeItem={(item, initialVariantId) =>
            setCustomizingState({ item, initialVariantId })
          }
        />

        {/* 4. Heritage Story & Branch Kitchens */}
        <section id="heritage" className="py-14 sm:py-20 bg-[#F3F0EA] border-t border-[#E7E4DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A6B2F]">
                  Our Story Since 1950
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715] text-balance">
                  Baked in Lahore Cantt for three generations.
                </h2>
                <p className="text-sm sm:text-base text-[#635B52] leading-relaxed">
                  Founded at St. John Building in Rahat Market, Lahore Cantt in 1950, Rahat Bakers &amp; Sweets built its reputation on honest butter, crisp laminated puff pastry, and slow-simmered khoya mithai.
                </p>
                <p className="text-sm text-[#635B52] leading-relaxed">
                  Every online order routes directly to your chosen Lahore kitchen so cakes are freshly frosted, patties come straight off the deck tray, and mithai boxes are sealed to order.
                </p>
              </div>

              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E7E4DD] bg-white">
                <img
                  src="/src/assets/images/cake_marble_cookies_1796817687102.jpg"
                  alt="Marble dry tea cake, black currant butter cookies, and roasted zeera biscuits on stone"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div id="branches" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BRANCHES.map((branch) => {
                const isSelected = branch.id === selectedBranchId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => {
                      setSelectedBranchId(branch.id);
                      setToastMessage(`Kitchen switched to ${branch.area}`);
                    }}
                    className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? 'bg-white border-[#213328] shadow-sm'
                        : 'bg-white/80 border-[#E7E4DD] hover:bg-white hover:border-[#C9C2B6]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                          {branch.area}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#213328]">
                            <Check className="w-3.5 h-3.5" />
                            <span>Active Kitchen</span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-[#1A1715]">
                        {branch.name}
                      </h3>
                      <p className="text-xs text-[#635B52] leading-relaxed">
                        {branch.address}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#F0EDE6] flex items-center justify-between text-xs text-[#635B52] tabular-nums">
                      <span>{branch.hours}</span>
                      <span className="font-medium text-[#1A1715]">
                        {branch.deliveryEta}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#FAF9F6] border-t border-[#E7E4DD] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-display text-xl font-bold text-[#1A1715]">
              Rahat Since 1950
            </div>
            <p className="text-xs text-[#635B52] mt-1">
              St. John Building, Rahat Market, Lahore Cantt · Interactive Online Ordering Demo
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#635B52]">
            <button
              type="button"
              onClick={() => jumpToCategory('cakes')}
              className="hover:text-[#1A1715] cursor-pointer"
            >
              Cakes
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('biscuits')}
              className="hover:text-[#1A1715] cursor-pointer"
            >
              Biscuits &amp; Rusk
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('mithai')}
              className="hover:text-[#1A1715] cursor-pointer"
            >
              Mithai
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('snacks')}
              className="hover:text-[#1A1715] cursor-pointer"
            >
              Patties &amp; Snacks
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('boxes')}
              className="hover:text-[#1A1715] cursor-pointer"
            >
              Gift Boxes
            </button>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="text-[#213328] font-semibold hover:underline cursor-pointer"
            >
              Order Bag ({bagCount})
            </button>
          </div>
        </div>
      </footer>

      {/* Customization Quick-View Modal */}
      <ProductModal
        item={customizingState?.item ?? null}
        initialVariantId={customizingState?.initialVariantId}
        isFavourite={
          customizingState ? favourites.includes(customizingState.item.id) : false
        }
        onToggleFavourite={toggleFavourite}
        onClose={() => setCustomizingState(null)}
        onAddToCart={addSelectionToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        orderMode={orderMode}
        onOrderModeChange={setOrderMode}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearBag={handleClearBag}
        onQuickAddById={handleQuickAddById}
        onOrderConfirmed={handleOrderConfirmed}
        activeOrder={activeOrder}
        onAdvanceOrderStage={handleAdvanceOrderStage}
        onStartNewOrder={handleStartNewOrder}
      />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:w-auto z-40 px-4 py-3 rounded-lg bg-[#213328] text-[#FAF9F6] shadow-lg flex items-center justify-between gap-4 text-xs sm:text-sm"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-[#E8C58E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>View Bag ({formatPKR(bagSubtotal)})</span>
          </button>
        </div>
      )}
    </div>
  );
}
