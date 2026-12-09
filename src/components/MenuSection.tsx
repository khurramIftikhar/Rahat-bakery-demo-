import { useMemo, useState } from 'react';
import { ArrowUpDown, Heart, MapPin, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  BRANCHES,
  CATEGORY_LIST,
  CategoryId,
  formatPKR,
  ItemVariant,
  MENU_ITEMS,
  MenuItem,
  TasteProfile,
} from '../data/menuData';
import { DishVisual } from './DishVisual';

export type OrderMode = 'delivery' | 'pickup';
export type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'prep-fast';

interface MenuSectionProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  tasteFilter: TasteProfile;
  onSelectTaste: (taste: TasteProfile) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  orderMode: OrderMode;
  onOrderModeChange: (mode: OrderMode) => void;
  selectedBranchId: string;
  onSelectBranch: (branchId: string) => void;
  itemQuantitiesInBag: Record<string, number>;
  onQuickAdd: (item: MenuItem, variant: ItemVariant) => void;
  onCustomizeItem: (item: MenuItem, initialVariantId?: string) => void;
}

export function MenuSection({
  selectedCategory,
  onSelectCategory,
  tasteFilter,
  onSelectTaste,
  searchQuery,
  onSearchChange,
  showSavedOnly,
  onToggleSavedOnly,
  favourites,
  onToggleFavourite,
  orderMode,
  onOrderModeChange,
  selectedBranchId,
  onSelectBranch,
  itemQuantitiesInBag,
  onQuickAdd,
  onCustomizeItem,
}: MenuSectionProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [cardVariantMap, setCardVariantMap] = useState<Record<string, string>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: MENU_ITEMS.length,
      cakes: 0,
      biscuits: 0,
      mithai: 0,
      snacks: 0,
      'fast-food': 0,
      pastries: 0,
      boxes: 0,
    };
    for (const item of MENU_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (tasteFilter === 'signature' && !item.isSignature) return false;
      if (tasteFilter === 'sweet' && item.taste !== 'sweet') return false;
      if (tasteFilter === 'savoury' && item.taste !== 'savoury') return false;
      if (showSavedOnly && !favourites.includes(item.id)) return false;
      if (q) {
        const hay = `${item.name} ${item.subCategory} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    if (sortOrder === 'prep-fast') {
      return [...list].sort((a, b) => a.prepMinutes - b.prepMinutes);
    }
    return list;
  }, [selectedCategory, tasteFilter, searchQuery, showSavedOnly, favourites, sortOrder]);

  const activeCategoryMeta =
    CATEGORY_LIST.find((c) => c.id === selectedCategory) ?? CATEGORY_LIST[0];

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const resetAllFilters = () => {
    onSelectCategory('all');
    onSelectTaste('all');
    onSearchChange('');
    setSortOrder('featured');
    if (showSavedOnly) onToggleSavedOnly();
  };

  return (
    <section id="menu" className="py-14 sm:py-20 border-t border-[#EFE3C2] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EFE3C2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-2">
              Online Ordering Catalog
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715] text-balance">
              {activeCategoryMeta.label}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C5349]">
              {activeCategoryMeta.summary}
            </p>
          </div>

          {/* Interactive Fulfillment & Branch Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex p-1 rounded-lg bg-[#FFF8DF] border border-[#EFE3C2]"
              role="group"
              aria-label="Order fulfillment method"
            >
              <button
                type="button"
                onClick={() => onOrderModeChange('delivery')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  orderMode === 'delivery'
                    ? 'bg-white text-[#1A1715] shadow-xs'
                    : 'text-[#5C5349] hover:text-[#1A1715]'
                }`}
              >
                Delivery ({selectedBranch.deliveryEta})
              </button>
              <button
                type="button"
                onClick={() => onOrderModeChange('pickup')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  orderMode === 'pickup'
                    ? 'bg-white text-[#1A1715] shadow-xs'
                    : 'text-[#5C5349] hover:text-[#1A1715]'
                }`}
              >
                Self Pickup
              </button>
            </div>

            <div className="relative flex items-center">
              <MapPin
                className="w-4 h-4 text-[#9A5D00] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                aria-label="Select Lahore kitchen branch"
                value={selectedBranchId}
                onChange={(e) => onSelectBranch(e.target.value)}
                className="pl-9 pr-8 py-2.5 min-h-[40px] rounded-lg border border-[#E8D49E] bg-white text-xs sm:text-sm font-medium text-[#1A1715] focus:outline-none focus:border-[#C4161C] cursor-pointer"
              >
                {BRANCHES.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.area} — {branch.name.split(' (')[0]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Rail + Search & Taste Filters */}
        <div className="py-6 space-y-4">
          {/* Category Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Menu categories"
          >
            {CATEGORY_LIST.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2.5 min-h-[42px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#C4161C] text-[#FFFFFF] border-[#C4161C]'
                      : 'bg-white text-[#5C5349] border-[#EFE3C2] hover:border-[#D9B65B] hover:text-[#1A1715]'
                  }`}
                >
                  <span>{cat.shortLabel}</span>
                  <span
                    className={`ml-2 text-xs tabular-nums ${
                      active ? 'text-[#FFFFFF]/75' : 'text-[#8E857B]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Taste Filter & Sort Strip */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-1">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#8E857B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search cakes, almond biscuits, patties, gulab jamun..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-10 py-2.5 min-h-[42px] rounded-lg border border-[#E8D49E] bg-white text-sm text-[#1A1715] placeholder:text-[#8E857B] focus:outline-none focus:border-[#C4161C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5349] hover:text-[#1A1715] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FFF8DF] border border-[#EFE3C2]"
                role="group"
                aria-label="Filter by taste profile"
              >
                <span className="px-2 text-[#5C5349] hidden sm:inline-flex items-center">
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                {(
                  [
                    { id: 'all', label: 'All Tastes' },
                    { id: 'signature', label: 'Signatures' },
                    { id: 'sweet', label: 'Kuch Meetha' },
                    { id: 'savoury', label: 'Kuch Namkeen' },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectTaste(option.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tasteFilter === option.id
                        ? 'bg-white text-[#1A1715] shadow-xs'
                        : 'text-[#5C5349] hover:text-[#1A1715]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="relative flex items-center">
                <ArrowUpDown
                  className="w-3.5 h-3.5 text-[#5C5349] absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  aria-label="Sort menu items"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="pl-8 pr-7 py-2 min-h-[40px] rounded-lg border border-[#E8D49E] bg-white text-xs font-medium text-[#1A1715] focus:outline-none focus:border-[#C4161C] cursor-pointer"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="prep-fast">Quickest Ready</option>
                </select>
              </div>

              <button
                type="button"
                onClick={onToggleSavedOnly}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showSavedOnly
                    ? 'bg-[#C4161C] text-[#FFFFFF] border-[#C4161C]'
                    : 'bg-white text-[#1A1715] border-[#E8D49E] hover:bg-[#FFF8DF]'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    showSavedOnly ? 'fill-[#FFFFFF]' : 'text-[#9A5D00]'
                  }`}
                />
                <span>Saved</span>
                <span className="tabular-nums opacity-80">({favourites.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[#5C5349] mb-6">
          <span className="tabular-nums">
            Showing {filteredItems.length} of {MENU_ITEMS.length} menu selections
          </span>
          {(selectedCategory !== 'all' ||
            tasteFilter !== 'all' ||
            searchQuery ||
            sortOrder !== 'featured' ||
            showSavedOnly) && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="font-medium text-[#9A5D00] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 3-Column Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 rounded-xl border border-[#EFE3C2] bg-white text-center max-w-lg mx-auto">
            <h3 className="font-display text-2xl font-bold text-[#1A1715]">
              No matching bakes or dishes
            </h3>
            <p className="mt-2 text-sm text-[#5C5349]">
              Try clearing your search term or switching back to the full Rahat Since 1950 kitchen catalog.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-medium hover:bg-[#9E1116] transition-colors cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const activeVariantId = cardVariantMap[item.id] ?? item.variants[0].id;
              const activeVariant =
                item.variants.find((v) => v.id === activeVariantId) ?? item.variants[0];
              const isFav = favourites.includes(item.id);
              const qtyInBag = itemQuantitiesInBag[item.id] ?? 0;

              return (
                <article
                  key={item.id}
                  className="group bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Visual Top (consistent 4:3 photography) */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onCustomizeItem(item, activeVariant.id)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
                      aria-label={`Inspect and customize ${item.name}`}
                    >
                      <DishVisual item={item} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavourite(item.id)}
                      aria-label={
                        isFav
                          ? `Remove ${item.name} from saved favourites`
                          : `Save ${item.name} to favourites`
                      }
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#FFFFFF]/90 border border-[#EFE3C2] flex items-center justify-center text-[#5C5349] hover:text-[#1A1715] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#9A5D00] text-[#9A5D00]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {/* Quiet 1-line unboxed metadata */}
                      <div className="flex items-center gap-1.5 text-xs text-[#5C5349] mb-1.5 truncate">
                        <span className="uppercase tracking-[0.06em] font-medium">
                          {item.subCategory}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.prepMinutes} min</span>
                        {item.savingsBadge ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#9A5D00] font-semibold">
                              {item.savingsBadge}
                            </span>
                          </>
                        ) : (
                          item.isSignature && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#9A5D00] font-medium">Signature</span>
                            </>
                          )
                        )}
                      </div>

                      <h3 className="text-[17px] font-semibold text-[#1A1715] leading-snug">
                        <button
                          type="button"
                          onClick={() => onCustomizeItem(item, activeVariant.id)}
                          className="text-left hover:text-[#9A5D00] transition-colors cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-sm text-[#5C5349] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Inline Quick Variant Selector */}
                      {item.variants.length > 1 && (
                        <div
                          className="mt-3.5 inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#FFF8DF] border border-[#EFE3C2]"
                          role="group"
                          aria-label={`Size options for ${item.name}`}
                        >
                          {item.variants.map((v) => {
                            const selected = v.id === activeVariant.id;
                            return (
                              <button
                                key={v.id}
                                type="button"
                                onClick={() =>
                                  setCardVariantMap((prev) => ({
                                    ...prev,
                                    [item.id]: v.id,
                                  }))
                                }
                                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  selected
                                    ? 'bg-white text-[#1A1715] shadow-xs'
                                    : 'text-[#5C5349] hover:text-[#1A1715]'
                                }`}
                              >
                                {v.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Price Baseline & Actions */}
                    <div className="pt-3.5 border-t border-[#FFF3C7] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-base font-bold text-[#1A1715] tabular-nums">
                          {formatPKR(activeVariant.price)}
                        </div>
                        <div className="text-xs text-[#5C5349] truncate">
                          {activeVariant.label}
                          {activeVariant.note ? ` · ${activeVariant.note}` : ''}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onCustomizeItem(item, activeVariant.id)}
                          className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-xs font-semibold text-[#1A1715] hover:bg-[#FFF8DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Options
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item, activeVariant)}
                          className="px-3.5 py-2 min-h-[40px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-xs font-semibold hover:bg-[#9E1116] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {qtyInBag > 0 ? `Add (${qtyInBag})` : 'Add'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
