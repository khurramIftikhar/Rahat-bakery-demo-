import { ShoppingBag } from 'lucide-react';
import { formatPKR } from '../data/menuData';

interface TopBarProps {
  bagCount: number;
  bagSubtotal: number;
  onOpenBag: () => void;
}

export function TopBar({ bagCount, bagSubtotal, onOpenBag }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E7E4DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#1A1715] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#213328]"
        >
          Rahat Since 1950
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#635B52]"
        >
          <a
            href="#menu"
            className="hover:text-[#1A1715] hover:underline underline-offset-4 decoration-[#9A6B2F] transition-colors whitespace-nowrap shrink-0"
          >
            Menu
          </a>
          <a
            href="#signatures"
            className="hover:text-[#1A1715] hover:underline underline-offset-4 decoration-[#9A6B2F] transition-colors whitespace-nowrap shrink-0"
          >
            Signatures
          </a>
          <a
            href="#heritage"
            className="hover:text-[#1A1715] hover:underline underline-offset-4 decoration-[#9A6B2F] transition-colors whitespace-nowrap shrink-0"
          >
            Heritage
          </a>
          <a
            href="#branches"
            className="hover:text-[#1A1715] hover:underline underline-offset-4 decoration-[#9A6B2F] transition-colors whitespace-nowrap shrink-0"
          >
            Branches
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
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
        </div>
      </div>
    </header>
  );
}
