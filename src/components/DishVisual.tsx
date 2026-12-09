import { useState } from 'react';
import { MenuItem } from '../data/menuData';

interface DishVisualProps {
  item: MenuItem;
  className?: string;
}

export function DishVisual({ item, className = '' }: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div className={`relative w-full aspect-[4/3] overflow-hidden bg-[#F3F0EA] ${className}`}>
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden bg-[#F3F0EA] flex flex-col items-center justify-center p-6 border-b border-[#E7E4DD] text-center ${className}`}
    >
      <span className="font-display text-xl font-bold text-[#1A1715]">
        {item.name}
      </span>
      <span className="mt-1.5 text-[11px] tracking-[0.12em] uppercase text-[#635B52] font-medium">
        {item.subCategory}
      </span>
    </div>
  );
}
