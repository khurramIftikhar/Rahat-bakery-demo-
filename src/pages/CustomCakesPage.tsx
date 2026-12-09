import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Plus, ShoppingBag } from 'lucide-react';
import { formatPKR, MENU_ITEMS, MenuItem } from '../data/menuData';
import { ConfiguredCartSelection } from '../components/ProductModal';
import { PageRoute } from '../components/TopBar';
import { DishVisual } from '../components/DishVisual';

interface CustomCakesPageProps {
  onNavigate: (page: PageRoute) => void;
  onAddToCart: (selection: ConfiguredCartSelection) => void;
  onCustomizeItem: (item: MenuItem) => void;
}

const OCCASIONS = [
  'Wedding / Walima',
  'Nikkah / Engagement',
  'Milestone Birthday',
  'Corporate Anniversary',
] as const;

const TIER_OPTIONS = [
  { id: '1-tier', label: '1-Tier Signature (3 LB)', serves: '15–20 guests', price: 5400 },
  { id: '2-tier', label: '2-Tier Celebration (6 LB)', serves: '35–45 guests', price: 11200 },
  { id: '3-tier', label: '3-Tier Grand Wedding (10 LB)', serves: '65–85 guests', price: 19500 },
  { id: '4-tier', label: '4-Tier Royal Banquet (16 LB)', serves: '110–140 guests', price: 31800 },
] as const;

const SPONGE_PAIRINGS = [
  { id: 'belgian', label: 'Belgian Dark Chocolate Ganache', extra: 0 },
  { id: 'honey', label: 'Wildflower Honey & Walnut Praline', extra: 450 },
  { id: 'fruit', label: 'Vanilla Fresh Cream & Seasonal Fruit', extra: 0 },
  { id: 'lemon', label: 'Baked Lemon Cream Cheese', extra: 600 },
  { id: 'lotus', label: 'Spiced Biscoff & Salted Caramel', extra: 750 },
] as const;

const FINISH_STYLES = [
  { id: 'chantilly', label: 'Velvet Fresh Cream & Berries', extra: 0 },
  { id: 'mirror', label: 'Mirror Cocoa Glaze & Gold Leaf', extra: 900 },
  { id: 'floral', label: 'Hand-Piped Swiss Buttercream Florals', extra: 1200 },
] as const;

export function CustomCakesPage({
  onNavigate,
  onAddToCart,
  onCustomizeItem,
}: CustomCakesPageProps) {
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [tierId, setTierId] = useState<string>(TIER_OPTIONS[1].id);
  const [spongeId, setSpongeId] = useState<string>(SPONGE_PAIRINGS[0].id);
  const [finishId, setFinishId] = useState<string>(FINISH_STYLES[1].id);
  const [eventDate, setEventDate] = useState<string>('');
  const [inscription, setInscription] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [inquiryCode, setInquiryCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const activeTier = TIER_OPTIONS.find((t) => t.id === tierId) ?? TIER_OPTIONS[1];
  const activeSponge =
    SPONGE_PAIRINGS.find((s) => s.id === spongeId) ?? SPONGE_PAIRINGS[0];
  const activeFinish =
    FINISH_STYLES.find((f) => f.id === finishId) ?? FINISH_STYLES[0];

  const estimatedTotal =
    activeTier.price + activeSponge.extra + activeFinish.extra;

  const readyCakes = MENU_ITEMS.filter((item) => item.category === 'cakes');

  const handleAddConfiguredCakeToBag = () => {
    const customCakeTemplate: MenuItem = {
      id: `custom-cake-${tierId}-${spongeId}`,
      name: `Custom ${occasion} Cake`,
      category: 'cakes',
      subCategory: 'Wedding & Celebration Atelier',
      description: `${activeTier.label} · ${activeSponge.label} · ${activeFinish.label}`,
      taste: 'sweet',
      isSignature: true,
      prepMinutes: 180,
      image: '/src/assets/images/cake_belgian_chocolate_1796817345138.jpg',
      variants: [
        {
          id: `${tierId}-${spongeId}-${finishId}`,
          label: `${activeTier.label} (${activeSponge.label.split(' ')[0]})`,
          price: estimatedTotal,
          note: activeTier.serves,
        },
      ],
    };

    onAddToCart({
      item: customCakeTemplate,
      variant: customCakeTemplate.variants[0],
      addons: [],
      quantity: 1,
      customMessage: [
        inscription.trim(),
        eventDate ? `Event: ${eventDate}` : '',
      ]
        .filter(Boolean)
        .join(' · '),
    });
  };

  const handleBookConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactPhone.trim() || contactPhone.trim().length < 7) {
      setErrorMsg('Please enter a phone number so our Lahore Cantt cake chef can call you.');
      return;
    }
    setErrorMsg('');
    const code = `CAKE-${Math.floor(1000 + Math.random() * 9000)}`;
    setInquiryCode(code);
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* Breadcrumb Strip */}
      <div className="bg-[#FFF8DF] border-b border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-3 text-xs text-[#5C5349]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 font-medium text-[#1A1715] hover:text-[#9A5D00] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>Wedding &amp; Celebration Cake Atelier</span>
        </div>
      </div>

      {/* Main Custom Cake Studio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-2">
            Bespoke Patisserie Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1715] text-balance">
            Wedding, Nikkah &amp; Celebration Cake Configurator
          </h1>
          <p className="mt-3 text-base text-[#5C5349] leading-relaxed">
            Configure tier sizing, sponge &amp; cream pairings, and finishing glazes with live pricing. Add your custom cake directly to your bag or book a tasting consultation with our Lahore Cantt pastry desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Configurator */}
          <div className="lg:col-span-7 bg-white border border-[#EFE3C2] rounded-xl p-6 sm:p-8 space-y-7">
            {/* Step 1: Occasion */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1A1715] mb-3">
                01. Select Occasion
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${
                      occasion === occ
                        ? 'border-[#C4161C] bg-[#C4161C] text-[#FFFFFF]'
                        : 'border-[#EFE3C2] bg-[#FFFFFF] text-[#1A1715] hover:border-[#D9B65B]'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Tiers */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1A1715] mb-3">
                02. Choose Tiers &amp; Weight
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TIER_OPTIONS.map((tier) => {
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#C4161C] bg-[#C4161C]/[0.05] text-[#1A1715]'
                          : 'border-[#EFE3C2] bg-white text-[#5C5349] hover:border-[#D9B65B]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#1A1715]">
                          {tier.label}
                        </div>
                        <div className="text-xs text-[#5C5349]">{tier.serves}</div>
                      </div>
                      <span className="text-sm font-semibold text-[#1A1715] tabular-nums">
                        {formatPKR(tier.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Sponge & Filling */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1A1715] mb-3">
                03. Sponge &amp; Cream Pairing
              </h2>
              <div className="space-y-2">
                {SPONGE_PAIRINGS.map((sponge) => {
                  const active = sponge.id === spongeId;
                  return (
                    <button
                      key={sponge.id}
                      type="button"
                      onClick={() => setSpongeId(sponge.id)}
                      className={`w-full px-4 py-3 rounded-lg border text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C4161C] bg-[#C4161C]/[0.05] text-[#1A1715]'
                          : 'border-[#EFE3C2] bg-white text-[#5C5349] hover:border-[#D9B65B]'
                      }`}
                    >
                      <span className="font-medium text-[#1A1715]">
                        {sponge.label}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#5C5349]">
                        {sponge.extra === 0 ? 'Included' : `+${formatPKR(sponge.extra)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Exterior Finish */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1A1715] mb-3">
                04. Exterior Finish
              </h2>
              <div className="space-y-2">
                {FINISH_STYLES.map((finish) => {
                  const active = finish.id === finishId;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setFinishId(finish.id)}
                      className={`w-full px-4 py-3 rounded-lg border text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C4161C] bg-[#C4161C]/[0.05] text-[#1A1715]'
                          : 'border-[#EFE3C2] bg-white text-[#5C5349] hover:border-[#D9B65B]'
                      }`}
                    >
                      <span className="font-medium text-[#1A1715]">
                        {finish.label}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#5C5349]">
                        {finish.extra === 0 ? 'Included' : `+${formatPKR(finish.extra)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Date & Inscription */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label
                  htmlFor="cake-event-date"
                  className="block text-xs font-semibold text-[#1A1715] mb-1.5"
                >
                  Celebration Date
                </label>
                <input
                  id="cake-event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                />
              </div>
              <div>
                <label
                  htmlFor="cake-inscription"
                  className="block text-xs font-semibold text-[#1A1715] mb-1.5"
                >
                  Plaque Inscription
                </label>
                <input
                  id="cake-inscription"
                  type="text"
                  maxLength={50}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="e.g., Mubarak Ayesha & Hamza"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                />
              </div>
            </div>
          </div>

          {/* Right Live Summary & Direct Order Module */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white border border-[#EFE3C2] rounded-xl overflow-hidden">
              {/* Live Architectural Cake Tier Visualizer */}
              <div className="relative w-full py-7 px-6 bg-gradient-to-b from-[#FFF7DB] via-[#FFFDF5] to-[#FFF8DF] border-b border-[#EFE3C2] flex flex-col items-center justify-center">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9A5D00] mb-3">
                  Live Tier Architecture · {tierId.replace('-', ' ').toUpperCase()}
                </span>

                {(() => {
                  const tierCount = Number(tierId.charAt(0)) || 2;
                  const finishPalette =
                    finishId === 'mirror'
                      ? { body: '#3B231A', trim: '#F5B700', top: '#5A3628', leaf: '#F5B700' }
                      : finishId === 'floral'
                        ? { body: '#FFF5D6', trim: '#C4161C', top: '#FCEAB8', leaf: '#E07A5F' }
                        : { body: '#FFFFFF', trim: '#C4161C', top: '#FFFDF7', leaf: '#C4161C' };

                  const widths = [112, 152, 196, 240];
                  const tierHeight = 32;
                  const baseY = 176;

                  return (
                    <svg
                      viewBox="0 0 300 205"
                      className="w-full max-w-[280px] h-auto"
                      role="img"
                      aria-label={`Live preview of ${activeTier.label} with ${activeFinish.label}`}
                    >
                      {/* Pedestal Cake Stand */}
                      <ellipse cx="150" cy="186" rx="126" ry="9" fill="#E8D49E" />
                      <rect x="132" y="186" width="36" height="10" rx="2" fill="#D4AF37" />
                      <ellipse cx="150" cy="197" rx="56" ry="5" fill="#C9A227" />

                      {/* Dynamic Stacked Tiers (bottom-up) */}
                      {Array.from({ length: tierCount }).map((_, idx) => {
                        const tierFromBottom = idx;
                        const width = widths[tierCount - 1 - tierFromBottom];
                        const x = 150 - width / 2;
                        const y = baseY - (tierFromBottom + 1) * tierHeight;

                        return (
                          <g key={tierFromBottom}>
                            <rect
                              x={x}
                              y={y}
                              width={width}
                              height={tierHeight}
                              rx="5"
                              fill={finishPalette.body}
                              stroke="#D9B65B"
                              strokeWidth="1.5"
                            />
                            {/* Glaze / Cream Top Band */}
                            <rect
                              x={x}
                              y={y}
                              width={width}
                              height="8"
                              rx="3"
                              fill={finishPalette.top}
                            />
                            {/* Decorative Ribbon Trim */}
                            <rect
                              x={x}
                              y={y + tierHeight - 6}
                              width={width}
                              height="5"
                              rx="1"
                              fill={finishPalette.trim}
                            />
                            {/* Accent Dot Pipings */}
                            <circle cx={x + 12} cy={y + 15} r="2.5" fill={finishPalette.leaf} />
                            <circle cx={150} cy={y + 15} r="2.5" fill={finishPalette.leaf} />
                            <circle cx={x + width - 12} cy={y + 15} r="2.5" fill={finishPalette.leaf} />
                          </g>
                        );
                      })}

                      {/* Top Crest Accent */}
                      {(() => {
                        const topY = baseY - tierCount * tierHeight;
                        return (
                          <g>
                            <circle cx="150" cy={topY - 9} r="6" fill="#C4161C" />
                            <circle cx="141" cy={topY - 6} r="4" fill="#F5B700" />
                            <circle cx="159" cy={topY - 6} r="4" fill="#F5B700" />
                          </g>
                        );
                      })()}
                    </svg>
                  );
                })()}

                {inscription.trim() ? (
                  <p className="mt-2 px-3 py-1 rounded bg-white border border-[#E8D49E] font-display italic text-sm font-semibold text-[#C4161C] text-center max-w-full truncate">
                    &ldquo;{inscription.trim()}&rdquo;
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] text-[#5C5349]">
                    Type an inscription to preview it on the plaque
                  </p>
                )}
              </div>
              <div className="p-6 space-y-5">
                <div>
                  <div className="text-xs text-[#9A5D00] font-semibold uppercase tracking-wider">
                    {occasion}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1A1715] mt-1">
                    {activeTier.label}
                  </h3>
                  <p className="text-xs text-[#5C5349] mt-1">
                    {activeTier.serves} · Minimum 24-hour advance preparation
                  </p>
                </div>

                <dl className="space-y-2 text-xs border-t border-b border-[#FFF3C7] py-4">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5349]">Sponge &amp; Cream</dt>
                    <dd className="font-medium text-[#1A1715] text-right">
                      {activeSponge.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5349]">Exterior Glaze</dt>
                    <dd className="font-medium text-[#1A1715] text-right">
                      {activeFinish.label}
                    </dd>
                  </div>
                  {inscription && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5C5349]">Inscription</dt>
                      <dd className="font-medium text-[#9A5D00] text-right italic">
                        &ldquo;{inscription}&rdquo;
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#5C5349]">
                    Estimated Cake Total
                  </span>
                  <span className="text-2xl font-bold text-[#1A1715] tabular-nums">
                    {formatPKR(estimatedTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddConfiguredCakeToBag}
                  className="w-full py-3 px-5 min-h-[46px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E1116] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Custom Cake to Order Bag</span>
                </button>
              </div>
            </div>

            {/* Optional Tasting / Consultation Request */}
            <div className="bg-[#FFF8DF] border border-[#EFE3C2] rounded-xl p-6">
              {inquiryCode ? (
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4161C]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Consultation Request Logged ({inquiryCode})</span>
                  </div>
                  <p className="text-xs text-[#5C5349]">
                    Our Lahore Cantt head pastry chef will reach out on {contactPhone} to confirm ribbon colors, delivery slot, and tasting samples.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookConsultation} className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#1A1715]">
                    Request Chef Callback for Multi-Tier Weddings
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+92 300 4383800"
                      aria-label="Phone number for chef callback"
                      className="flex-1 px-3 py-2 rounded-lg border border-[#E8D49E] bg-white text-xs text-[#1A1715]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg border border-[#C4161C] bg-white text-xs font-semibold text-[#C4161C] hover:bg-[#FFFFFF] whitespace-nowrap cursor-pointer"
                    >
                      Book Callback
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-xs text-[#9B2C2C]">{errorMsg}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ready-to-Order Signature Cakes */}
      <section className="py-14 bg-[#FFF8DF] border-t border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-1">
                Same-Day Dispatch
              </p>
              <h2 className="font-display text-3xl font-bold text-[#1A1715]">
                Ready Daily Counter Cakes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm font-semibold text-[#C4161C] hover:underline cursor-pointer"
            >
              Browse Full Bakery Catalog →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {readyCakes.map((cake) => (
              <div
                key={cake.id}
                className="group bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onCustomizeItem(cake)}
                  className="block w-full text-left cursor-pointer"
                >
                  <DishVisual item={cake} />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#5C5349] mb-1">
                      {cake.subCategory} · {cake.prepMinutes} min
                    </div>
                    <h3 className="text-base font-semibold text-[#1A1715]">
                      {cake.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5C5349] line-clamp-2">
                      {cake.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#FFF3C7] flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1A1715] tabular-nums">
                      From {formatPKR(cake.variants[0].price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCustomizeItem(cake)}
                      className="px-3.5 py-2 rounded-lg bg-[#C4161C] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#9E1116] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Select Size</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
