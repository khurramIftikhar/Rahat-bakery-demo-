import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, X, Check } from 'lucide-react';
import { AddonOption, formatPKR, ItemVariant, MenuItem } from '../data/menuData';
import { DishVisual } from './DishVisual';

export interface ConfiguredCartSelection {
  item: MenuItem;
  variant: ItemVariant;
  addons: AddonOption[];
  quantity: number;
  customMessage: string;
}

interface ProductModalProps {
  item: MenuItem | null;
  initialVariantId?: string;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onClose: () => void;
  onAddToCart: (selection: ConfiguredCartSelection) => void;
}

export function ProductModal({
  item,
  initialVariantId,
  isFavourite,
  onToggleFavourite,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [customMessage, setCustomMessage] = useState<string>('');

  useEffect(() => {
    if (item) {
      setSelectedVariantId(initialVariantId || item.variants[0]?.id || '');
      setSelectedAddonIds([]);
      setQuantity(1);
      setCustomMessage('');
    }
  }, [item, initialVariantId]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const activeVariant =
    item.variants.find((v) => v.id === selectedVariantId) ?? item.variants[0];
  const chosenAddons = (item.addons ?? []).filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsSum = chosenAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = activeVariant.price + addonsSum;
  const lineTotal = unitPrice * quantity;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    onAddToCart({
      item,
      variant: activeVariant,
      addons: chosenAddons,
      quantity,
      customMessage: customMessage.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1715]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#E7E4DD] rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product customization"
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-lg bg-[#FAF9F6]/90 border border-[#E7E4DD] text-[#1A1715] flex items-center justify-center hover:bg-[#F3F0EA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Visual & Dietary Info */}
        <div className="md:col-span-5 bg-[#F3F0EA] border-b md:border-b-0 md:border-r border-[#E7E4DD] flex flex-col justify-between">
          <div>
            <DishVisual item={item} />
          </div>
          <div className="p-6 space-y-3 text-xs text-[#635B52]">
            <div className="flex items-center justify-between border-b border-[#E7E4DD] pb-3">
              <span>Preparation Window</span>
              <span className="font-medium text-[#1A1715] tabular-nums">
                {item.prepMinutes} mins fresh
              </span>
            </div>
            {item.allergenNote && (
              <div className="flex items-start justify-between gap-4 border-b border-[#E7E4DD] pb-3">
                <span>Kitchen Note</span>
                <span className="text-right text-[#1A1715]">{item.allergenNote}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => onToggleFavourite(item.id)}
              className="w-full py-2.5 px-3 rounded-lg border border-[#DCD6CA] bg-[#FAF9F6] text-[#1A1715] font-medium inline-flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavourite ? 'fill-[#9A6B2F] text-[#9A6B2F]' : 'text-[#635B52]'
                }`}
              />
              <span>{isFavourite ? 'Saved to Favourites' : 'Save to Favourites'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#635B52] mb-1.5">
                <span>{item.subCategory}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{item.taste}</span>
                {item.savingsBadge ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9A6B2F] font-semibold">
                      {item.savingsBadge}
                    </span>
                  </>
                ) : (
                  item.isSignature && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#9A6B2F] font-medium">House Signature</span>
                    </>
                  )
                )}
              </div>
              <h2
                id="pdp-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1A1715] leading-tight pr-8"
              >
                {item.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#635B52]">
                {item.description}
              </p>
            </div>

            {/* Variant / Weight Selection */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                  Select Size / Weight
                </span>
                <span className="text-xs text-[#635B52]">Required</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.variants.map((variant) => {
                  const active = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`p-3 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#213328] bg-[#213328]/[0.05] text-[#1A1715]'
                          : 'border-[#E7E4DD] bg-white text-[#635B52] hover:border-[#C9C2B6]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#1A1715] truncate">
                          {variant.label}
                        </div>
                        {variant.note && (
                          <div className="text-xs text-[#635B52]">{variant.note}</div>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-[#1A1715] tabular-nums shrink-0">
                        {formatPKR(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Add-ons */}
            {item.addons && item.addons.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                    Optional Pairings &amp; Finishing
                  </span>
                  <span className="text-xs text-[#635B52]">Optional</span>
                </div>
                <div className="space-y-2">
                  {item.addons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#213328] bg-[#213328]/[0.05] text-[#1A1715]'
                            : 'border-[#E7E4DD] bg-white text-[#635B52] hover:border-[#C9C2B6]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              checked
                                ? 'bg-[#213328] border-[#213328] text-white'
                                : 'border-[#C9C2B6] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="font-medium text-[#1A1715]">
                            {addon.label}
                          </span>
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[#1A1715]">
                          +{formatPKR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Cake / Gift Note */}
            {item.supportsCustomMessage && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="custom-cake-note"
                    className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]"
                  >
                    Inscription or Gift Card Note
                  </label>
                  <span className="text-xs text-[#635B52] tabular-nums">
                    {customMessage.length}/60
                  </span>
                </div>
                <input
                  id="custom-cake-note"
                  type="text"
                  maxLength={60}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="e.g., Happy Anniversary Ammi & Abbu"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD6CA] bg-white text-sm text-[#1A1715] placeholder:text-[#8E857B] focus:outline-none focus:border-[#213328]"
                />
              </div>
            )}
          </div>

          {/* Sticky Bottom Purchase Bar */}
          <div className="pt-5 border-t border-[#E7E4DD] flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="inline-flex items-center border border-[#DCD6CA] rounded-lg bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-[#1A1715] hover:bg-[#F3F0EA] rounded-l-lg cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-11 h-11 flex items-center justify-center text-[#1A1715] hover:bg-[#F3F0EA] rounded-r-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#213328] text-[#FAF9F6] text-sm font-semibold hover:bg-[#19271F] transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <span>Add to Order Bag</span>
              <span className="tabular-nums">{formatPKR(lineTotal)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
