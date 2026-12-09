import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  AddonOption,
  BRANCHES,
  formatPKR,
  ItemVariant,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { OrderMode } from './MenuSection';

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  variant: ItemVariant;
  addons: AddonOption[];
  quantity: number;
  customMessage: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  branchName: string;
  orderMode: OrderMode;
  paymentMethod: 'cod' | 'card-on-delivery';
  total: number;
  itemCount: number;
  stage: 0 | 1 | 2;
  createdAt: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orderMode: OrderMode;
  onOrderModeChange: (mode: OrderMode) => void;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearBag: () => void;
  onQuickAddById: (itemId: string) => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
  activeOrder: ConfirmedOrder | null;
  onAdvanceOrderStage: () => void;
  onStartNewOrder: () => void;
}

const FREE_DELIVERY_THRESHOLD = 2500;
const DELIVERY_FEE = 180;

const STAGE_LABELS = [
  { title: 'Order Confirmed', detail: 'Received by kitchen counter' },
  { title: 'Fresh Baking & Packing', detail: 'Hand-packed in thermal box' },
  { title: 'Out for Delivery', detail: 'Rider dispatched from branch' },
];

export function CartDrawer({
  isOpen,
  onClose,
  items,
  orderMode,
  onOrderModeChange,
  selectedBranchId,
  onSelectBranch,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onQuickAddById,
  onOrderConfirmed,
  activeOrder,
  onAdvanceOrderStage,
  onStartNewOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card-on-delivery'>('cod');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (activeOrder) {
      setStep('confirmed');
    } else if (step === 'confirmed') {
      setStep('bag');
    }
  }, [activeOrder, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const branch = BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];
  const subtotal = items.reduce((sum, entry) => {
    const addonTotal = entry.addons.reduce((a, b) => a + b.price, 0);
    return sum + (entry.variant.price + addonTotal) * entry.quantity;
  }, 0);

  const deliveryFee =
    orderMode === 'pickup' || subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const suggestedPairings = MENU_ITEMS.filter((m) =>
    ['one-bite-chicken-patties', 'cake-rusk', 'almond-biscuits', 'chocolate-mousse-cup'].includes(
      m.id
    )
  ).filter((m) => !items.some((ci) => ci.item.id === m.id));

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your full name for the kitchen receipt.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (orderMode === 'delivery' && !address.trim()) {
      setFormError('Please provide your street address or sector in Lahore.');
      return;
    }
    setFormError('');

    const randomCode = Math.floor(100 + Math.random() * 900);
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

    onOrderConfirmed({
      orderNumber: `RHT-1950-${randomCode}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address:
        orderMode === 'pickup'
          ? `Self Pickup — ${branch.name}`
          : address.trim(),
      branchName: branch.name,
      orderMode,
      paymentMethod,
      total: grandTotal,
      itemCount: totalCount,
      stage: 0,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1715]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag and checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] h-full flex flex-col border-l border-[#EFE3C2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#EFE3C2] bg-white flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1A1715]">
              {step === 'bag' && 'Your Order Bag'}
              {step === 'checkout' && 'Checkout Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            <p className="text-xs text-[#5C5349]">
              {branch.area} · {orderMode === 'delivery' ? 'Doorstep Delivery' : 'Counter Pickup'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 rounded-lg border border-[#EFE3C2] flex items-center justify-center text-[#1A1715] hover:bg-[#FFF8DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {step === 'confirmed' && activeOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-white border border-[#EFE3C2] space-y-3">
                <div className="flex items-center gap-2.5 text-[#C4161C]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-semibold">
                    Order placed with {activeOrder.branchName}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#FFF3C7] flex items-center justify-between">
                  <span className="text-xs text-[#5C5349]">Receipt Reference</span>
                  <span className="font-mono-code text-xs font-medium text-[#1A1715]">
                    #{activeOrder.orderNumber}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#5C5349]">Recipient</span>
                  <span className="font-medium text-[#1A1715]">
                    {activeOrder.customerName} · {activeOrder.phone}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 text-xs">
                  <span className="text-[#5C5349] shrink-0">Destination</span>
                  <span className="text-right font-medium text-[#1A1715]">
                    {activeOrder.address}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#FFF3C7] flex items-center justify-between">
                  <span className="text-xs text-[#5C5349]">
                    Total ({activeOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card on Delivery'})
                  </span>
                  <span className="text-base font-bold text-[#1A1715] tabular-nums">
                    {formatPKR(activeOrder.total)}
                  </span>
                </div>
              </div>

              {/* Interactive Order Progress Tracker */}
              <div className="p-5 rounded-xl bg-[#FFF8DF] border border-[#EFE3C2] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                    Live Kitchen Progress
                  </h3>
                  <span className="text-xs text-[#5C5349] tabular-nums">
                    Placed {activeOrder.createdAt}
                  </span>
                </div>

                <ol className="space-y-3.5">
                  {STAGE_LABELS.map((stageItem, idx) => {
                    const completed = idx <= activeOrder.stage;
                    const current = idx === activeOrder.stage;
                    return (
                      <li key={stageItem.title} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 border ${
                            completed
                              ? 'bg-[#C4161C] border-[#C4161C] text-[#FFFFFF]'
                              : 'bg-white border-[#D9B65B] text-[#5C5349]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <div
                            className={`text-sm font-semibold ${
                              completed ? 'text-[#1A1715]' : 'text-[#8E857B]'
                            }`}
                          >
                            {stageItem.title}
                            {current ? ' — Active' : ''}
                          </div>
                          <div className="text-xs text-[#5C5349]">
                            {idx === 2 && activeOrder.orderMode === 'pickup'
                              ? 'Ready at branch pickup desk'
                              : stageItem.detail}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="pt-2 flex items-center gap-2.5">
                  {activeOrder.stage < 2 && (
                    <button
                      type="button"
                      onClick={onAdvanceOrderStage}
                      className="flex-1 py-2.5 px-3 rounded-lg border border-[#C4161C] bg-white text-xs font-semibold text-[#C4161C] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      Simulate Next Kitchen Stage
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onStartNewOrder();
                      setStep('bag');
                    }}
                    className="flex-1 py-2.5 px-3 rounded-lg bg-[#C4161C] text-xs font-semibold text-[#FFFFFF] hover:bg-[#9E1116] transition-colors cursor-pointer"
                  >
                    Start New Order
                  </button>
                </div>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white border border-[#EFE3C2] space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#1A1715]">
                  <span>Fulfillment &amp; Kitchen Branch</span>
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="text-[#9A5D00] hover:underline cursor-pointer"
                  >
                    Edit Bag
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onOrderModeChange('delivery')}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                      orderMode === 'delivery'
                        ? 'bg-[#C4161C] text-white border-[#C4161C]'
                        : 'bg-[#FFFFFF] text-[#5C5349] border-[#EFE3C2]'
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderModeChange('pickup')}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                      orderMode === 'pickup'
                        ? 'bg-[#C4161C] text-white border-[#C4161C]'
                        : 'bg-[#FFFFFF] text-[#5C5349] border-[#EFE3C2]'
                    }`}
                  >
                    Self Pickup
                  </button>
                </div>
                <select
                  aria-label="Branch"
                  value={selectedBranchId}
                  onChange={(e) => onSelectBranch(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-xs font-medium text-[#1A1715]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.deliveryEta})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#1A1715] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Bilal Tariq"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-white text-sm text-[#1A1715] focus:outline-none focus:border-[#C4161C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-[#1A1715] mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 0300 4511950"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-white text-sm text-[#1A1715] focus:outline-none focus:border-[#C4161C]"
                  />
                </div>

                {orderMode === 'delivery' && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-[#1A1715] mb-1"
                    >
                      Delivery Address (Lahore)
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House #, Street, Sector / Block, Landmark"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-white text-sm text-[#1A1715] focus:outline-none focus:border-[#C4161C]"
                    />
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold text-[#1A1715] mb-1.5">
                    Payment Preference
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                        paymentMethod === 'cod'
                          ? 'border-[#C4161C] bg-[#C4161C]/[0.06] text-[#1A1715]'
                          : 'border-[#EFE3C2] bg-white text-[#5C5349]'
                      }`}
                    >
                      Cash on Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card-on-delivery')}
                      className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                        paymentMethod === 'card-on-delivery'
                          ? 'border-[#C4161C] bg-[#C4161C]/[0.06] text-[#1A1715]'
                          : 'border-[#EFE3C2] bg-white text-[#5C5349]'
                      }`}
                    >
                      Card on Delivery
                    </button>
                  </div>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#9B2C2C] bg-[#FFF5F5] border border-[#FED7D7] px-3 py-2 rounded-lg"
                >
                  {formError}
                </p>
              )}
            </form>
          ) : (
            <>
              {/* Free Delivery Progress */}
              {orderMode === 'delivery' && (
                <div className="p-3.5 rounded-xl bg-white border border-[#EFE3C2]">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-[#1A1715]">
                      {amountToFreeDelivery === 0
                        ? 'Complimentary Lahore delivery unlocked'
                        : `Add ${formatPKR(amountToFreeDelivery)} more for free delivery`}
                    </span>
                    <span className="tabular-nums text-[#5C5349]">
                      {freeDeliveryProgress}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#FFF8DF] overflow-hidden">
                    <div
                      className="h-full bg-[#C4161C] transition-all duration-300"
                      style={{ width: `${freeDeliveryProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Empty State vs Item List */}
              {items.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FFF8DF] border border-[#EFE3C2] mx-auto flex items-center justify-center text-[#5C5349]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1A1715]">
                    Your order bag is empty
                  </h3>
                  <p className="text-sm text-[#5C5349] max-w-xs mx-auto">
                    Explore our cakes, heritage biscuits, desi ghee mithai, or add a classic tea-time favourite below.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#5C5349]">
                    <span className="tabular-nums font-medium">
                      {items.reduce((sum, i) => sum + i.quantity, 0)} items selected
                    </span>
                    <button
                      type="button"
                      onClick={onClearBag}
                      className="text-[#9B2C2C] hover:underline font-medium cursor-pointer"
                    >
                      Clear bag
                    </button>
                  </div>

                  <ul className="divide-y divide-[#EFE3C2] bg-white border border-[#EFE3C2] rounded-xl px-4">
                    {items.map((entry) => {
                      const addonSum = entry.addons.reduce((a, b) => a + b.price, 0);
                      const lineTotal = (entry.variant.price + addonSum) * entry.quantity;
                      return (
                        <li key={entry.cartKey} className="py-4 space-y-2.5">
                          <div className="flex items-start gap-3">
                            <img
                              src={entry.item.image}
                              alt={entry.item.name}
                              referrerPolicy="no-referrer"
                              className="w-14 h-14 rounded-lg object-cover border border-[#EFE3C2] shrink-0 bg-[#FFF8DF]"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="text-sm font-semibold text-[#1A1715] leading-snug">
                                  {entry.item.name}
                                </div>
                                <span className="text-sm font-semibold text-[#1A1715] tabular-nums shrink-0">
                                  {formatPKR(lineTotal)}
                                </span>
                              </div>
                              <div className="text-xs text-[#5C5349] mt-0.5">
                                {entry.variant.label}
                                {entry.addons.length > 0 &&
                                  ` · +${entry.addons.map((a) => a.label).join(', ')}`}
                              </div>
                              {entry.customMessage && (
                                <div className="text-xs text-[#9A5D00] mt-1 italic">
                                  Note: &ldquo;{entry.customMessage}&rdquo;
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pl-[68px]">
                            <div className="inline-flex items-center border border-[#E8D49E] rounded-lg bg-[#FFFFFF]">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${entry.item.name}`}
                                onClick={() => onUpdateQuantity(entry.cartKey, -1)}
                                className="w-8 h-8 flex items-center justify-center text-[#1A1715] hover:bg-[#FFF8DF] rounded-l-lg cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${entry.item.name}`}
                                onClick={() => onUpdateQuantity(entry.cartKey, 1)}
                                className="w-8 h-8 flex items-center justify-center text-[#1A1715] hover:bg-[#FFF8DF] rounded-r-lg cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(entry.cartKey)}
                              aria-label={`Remove ${entry.item.name}`}
                              className="text-xs text-[#5C5349] hover:text-[#9B2C2C] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Suggested Tea-Time Pairings with Thumbnails */}
              {suggestedPairings.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5349]">
                    Popular Tea-Time Pairings
                  </div>
                  <div className="space-y-2">
                    {suggestedPairings.map((suggestion) => (
                      <div
                        key={suggestion.id}
                        className="p-2.5 rounded-lg bg-white border border-[#EFE3C2] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={suggestion.image}
                            alt={suggestion.name}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-md object-cover border border-[#EFE3C2] shrink-0 bg-[#FFF8DF]"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#1A1715] truncate">
                              {suggestion.name}
                            </div>
                            <div className="text-xs text-[#5C5349] tabular-nums">
                              {suggestion.variants[0].label} ·{' '}
                              {formatPKR(suggestion.variants[0].price)}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAddById(suggestion.id)}
                          className="px-3 py-1.5 rounded-md border border-[#E8D49E] bg-[#FFFFFF] text-xs font-semibold text-[#1A1715] hover:bg-[#FFF8DF] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-6 border-t border-[#EFE3C2] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#5C5349]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#1A1715]">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#5C5349]">
                <span>
                  {orderMode === 'pickup' ? 'Counter Pickup' : 'Lahore Delivery'}
                </span>
                <span className="tabular-nums text-[#1A1715]">
                  {deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#FFF3C7] flex items-center justify-between font-bold text-base text-[#1A1715]">
                <span>Total</span>
                <span className="tabular-nums">{formatPKR(grandTotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-5 min-h-[46px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E1116] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 px-5 min-h-[46px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E1116] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm Order · {formatPKR(grandTotal)}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
