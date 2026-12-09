import { ArrowLeft } from 'lucide-react';
import { CategoryId, ItemVariant, MenuItem, TasteProfile } from '../data/menuData';
import { MenuSection, OrderMode } from '../components/MenuSection';
import { PageRoute } from '../components/TopBar';

interface MenuPageProps {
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
  onNavigate: (page: PageRoute) => void;
}

export function MenuPage({ onNavigate, ...menuProps }: MenuPageProps) {
  return (
    <div>
      {/* Compact Page Header Strip */}
      <div className="bg-[#FFF8DF] border-b border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#5C5349]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 font-medium text-[#1A1715] hover:text-[#9A5D00] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span>Online Ordering Catalog</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('cakes')}
            className="text-xs font-semibold text-[#C4161C] hover:underline cursor-pointer"
          >
            Need a multi-tier Wedding or Custom Cake? Open Cake Configurator →
          </button>
        </div>
      </div>

      <MenuSection {...menuProps} />
    </div>
  );
}
