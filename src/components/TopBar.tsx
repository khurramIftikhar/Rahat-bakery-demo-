import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { formatPKR } from '../data/menuData';

export type PageRoute = 'home' | 'menu' | 'cakes' | 'heritage' | 'outlets';

interface TopBarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  bagCount: number;
  bagSubtotal: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Online Menu' },
  { id: 'cakes', label: 'Custom Cakes' },
  { id: 'heritage', label: 'Our Story' },
  { id: 'outlets', label: 'Outlets' },
];

export function TopBar({
  currentPage,
  onNavigate,
  bagCount,
  bagSubtotal,
  onOpenBag,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E7E4DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Rahat Since 1950 — Home"
          className="inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#213328]"
        >
          <img
            src="/assets/aistudio/cropped-logo-1-120x62_83b5fdff.png"
            alt="Rahat Since 1950"
            width={120}
            height={62}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#635B52]"
        >
          {NAV_ITEMS.map((nav) => {
            const active = currentPage === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleNav(nav.id)}
                aria-current={active ? 'page' : undefined}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  active
                    ? 'text-[#1A1715] font-semibold border-[#9A6B2F]'
                    : 'border-transparent hover:text-[#1A1715] hover:border-[#DCD6CA]'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ compact mobile nav drawer trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#213328] text-[#FAF9F6] text-sm font-medium hover:bg-[#19271F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order Bag</span>
            <span className="tabular-nums text-xs opacity-90 border-l border-white/25 pl-2">
              {bagCount > 0 ? `${bagCount} · ${formatPKR(bagSubtotal)}` : '0'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-lg border border-[#DCD6CA] bg-white text-[#1A1715] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E7E4DD] bg-[#FAF9F6] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((nav) => {
            const active = currentPage === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleNav(nav.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#213328] text-[#FAF9F6]'
                    : 'text-[#1A1715] hover:bg-[#F3F0EA]'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
