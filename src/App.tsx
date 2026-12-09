import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';
import {
  BRANCHES,
  BRAND_CONTACT,
  CategoryId,
  formatPKR,
  ItemVariant,
  MENU_ITEMS,
  MenuItem,
  TasteProfile,
} from './data/menuData';
import { PageRoute, TopBar } from './components/TopBar';
import { OrderMode } from './components/MenuSection';
import { ConfiguredCartSelection, ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem, ConfirmedOrder } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CustomCakesPage } from './pages/CustomCakesPage';
import { HeritagePage } from './pages/HeritagePage';
import { OutletsPage } from './pages/OutletsPage';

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

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (hash === 'menu' || hash === 'cakes' || hash === 'heritage' || hash === 'outlets') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromHash());
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [tasteFilter, setTasteFilter] = useState<TasteProfile>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [showPromoBanner, setShowPromoBanner] = useState(true);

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
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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

  const navigateTo = (page: PageRoute) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const jumpToCategoryOnMenuPage = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setTasteFilter('all');
    if (showSavedOnly) setShowSavedOnly(false);
    navigateTo('menu');
  };

  const jumpWithTasteOnMenuPage = (taste: TasteProfile) => {
    setSelectedCategory('all');
    setTasteFilter(taste);
    if (showSavedOnly) setShowSavedOnly(false);
    navigateTo('menu');
  };

  const handleBranchSelection = (branchId: string) => {
    setSelectedBranchId(branchId);
    const chosen = BRANCHES.find((b) => b.id === branchId);
    if (chosen) {
      setToastMessage(`Kitchen switched to ${chosen.area}`);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1A1715]">
        {showPromoBanner && (
          <div className="bg-[#C4161C] text-white text-xs py-1.5 px-4 border-b border-[#9E1116]">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 truncate">
                <span className="font-semibold text-[#FDE047] whitespace-nowrap">
                  Free Lahore Delivery Rs. 2,500+
                </span>
                <span aria-hidden="true" className="hidden sm:inline opacity-70">·</span>
                <span className="hidden sm:inline truncate">
                  Baked fresh daily at St. John Building, Rahat Market Cantt
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateTo('menu')}
                  className="font-semibold text-[#FDE047] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Order Now
                </button>
                <button
                  type="button"
                  onClick={() => setShowPromoBanner(false)}
                  aria-label="Dismiss announcement"
                  className="p-0.5 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        <TopBar
          currentPage={currentPage}
          onNavigate={navigateTo}
          bagCount={bagCount}
          bagSubtotal={bagSubtotal}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  selectedBranchId={selectedBranchId}
                  activeOrder={activeOrder}
                  onNavigate={navigateTo}
                  onJumpToCategory={jumpToCategoryOnMenuPage}
                  onJumpWithTaste={jumpWithTasteOnMenuPage}
                  onOpenBag={() => setIsBagOpen(true)}
                  onCustomizeItem={(item) => setCustomizingState({ item })}
                  onQuickAdd={handleQuickAdd}
                />
              )}

        {currentPage === 'menu' && (
          <MenuPage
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
            onSelectBranch={handleBranchSelection}
            itemQuantitiesInBag={itemQuantitiesInBag}
            onQuickAdd={handleQuickAdd}
            onCustomizeItem={(item, initialVariantId) =>
              setCustomizingState({ item, initialVariantId })
            }
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'cakes' && (
          <CustomCakesPage
            onNavigate={navigateTo}
            onAddToCart={addSelectionToCart}
            onCustomizeItem={(item) => setCustomizingState({ item })}
          />
        )}

        {currentPage === 'heritage' && (
          <HeritagePage onNavigate={navigateTo} />
        )}

        {currentPage === 'outlets' && (
          <OutletsPage
            selectedBranchId={selectedBranchId}
            onSelectBranch={handleBranchSelection}
            onNavigate={navigateTo}
          />
        )}
            </motion.div>
          </AnimatePresence>
        </main>

      {/* Multi-Page Heritage Footer */}
      <footer className="bg-[#FFF8DF] border-t-2 border-[#F5B700] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              aria-label="Rahat Since 1950 — Home"
              className="inline-flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4161C]"
            >
              <img
                src="/assets/aistudio/cropped-logo-1-120x62_83b5fdff.png"
                alt="Rahat Since 1950"
                width={120}
                height={62}
                className="h-12 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-[#5C5349] leading-relaxed max-w-sm">
              {BRAND_CONTACT.headOffice}
            </p>
            <p className="text-xs text-[#5C5349] tabular-nums">
              {BRAND_CONTACT.phones[0]} · {BRAND_CONTACT.email}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9A5D00]">
              Pages
            </div>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-medium text-[#5C5349]">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="text-left hover:text-[#1A1715] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigateTo('menu')}
                className="text-left hover:text-[#1A1715] cursor-pointer"
              >
                Online Menu
              </button>
              <button
                type="button"
                onClick={() => navigateTo('cakes')}
                className="text-left hover:text-[#1A1715] cursor-pointer"
              >
                Custom Cakes
              </button>
              <button
                type="button"
                onClick={() => navigateTo('heritage')}
                className="text-left hover:text-[#1A1715] cursor-pointer"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => navigateTo('outlets')}
                className="text-left hover:text-[#1A1715] cursor-pointer"
              >
                Outlets &amp; Franchise
              </button>
              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="text-left text-[#C4161C] font-semibold hover:underline cursor-pointer"
              >
                Order Bag ({bagCount})
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#9A5D00]">
              Quick Counters
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#5C5349]">
              <button
                type="button"
                onClick={() => jumpToCategoryOnMenuPage('cakes')}
                className="hover:text-[#1A1715] cursor-pointer"
              >
                Cakes
              </button>
              <button
                type="button"
                onClick={() => jumpToCategoryOnMenuPage('biscuits')}
                className="hover:text-[#1A1715] cursor-pointer"
              >
                Biscuits &amp; Rusk
              </button>
              <button
                type="button"
                onClick={() => jumpToCategoryOnMenuPage('mithai')}
                className="hover:text-[#1A1715] cursor-pointer"
              >
                Mithai
              </button>
              <button
                type="button"
                onClick={() => jumpToCategoryOnMenuPage('snacks')}
                className="hover:text-[#1A1715] cursor-pointer"
              >
                Patties &amp; Snacks
              </button>
              <button
                type="button"
                onClick={() => jumpToCategoryOnMenuPage('boxes')}
                className="hover:text-[#1A1715] cursor-pointer"
              >
                Gift Boxes
              </button>
            </div>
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
        onSelectBranch={handleBranchSelection}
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
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:w-auto z-40 px-4 py-3 rounded-lg bg-[#C4161C] text-[#FFFFFF] shadow-lg flex items-center justify-between gap-4 text-xs sm:text-sm"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-[#FDE047] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>View Bag ({formatPKR(bagSubtotal)})</span>
          </button>
        </div>
      )}
      </div>
    </MotionConfig>
  );
}
