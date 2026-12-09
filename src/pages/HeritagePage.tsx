import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_CONTACT, HERITAGE_MILESTONES } from '../data/menuData';
import { PageRoute } from '../components/TopBar';

interface HeritagePageProps {
  onNavigate: (page: PageRoute) => void;
}

const CRAFTSMANSHIP_PILLARS = [
  {
    index: '01.',
    title: '36-Layer Laminated Puff Pastry',
    detail:
      'Rolled with chilled butter and baked in deck ovens throughout the day so every One-Bite and Large Chicken Patty shatters delicately at first bite.',
    image: '/src/assets/images/dish_chicken_patties_1796817991562.jpg',
  },
  {
    index: '02.',
    title: 'Pure Desi Ghee & Slow-Reduced Khoya',
    detail:
      'Our gulab jamun, pista barfi, and badam halwajat begin with slow-simmered buffalo milk and saffron-rosewater syrup—never artificial shortcuts.',
    image: '/src/assets/images/dish_gulab_jamun_1796817990525.jpg',
  },
  {
    index: '03.',
    title: 'Roasted California Almond Biscuits',
    detail:
      'First perfected at St. John Building in 1950, our crisp butter shortbread and cardamom nan khatai remain Pakistan’s quintessential tea-time gift.',
    image: '/src/assets/images/dish_almond_biscuits_1796817990663.jpg',
  },
  {
    index: '04.',
    title: 'Belgian Ganache & Fresh Cream Patisserie',
    detail:
      'Chilled dairy Chantilly cream, dark Belgian couverture, and seasonal orchard fruit folded into feather-light sponge for every milestone.',
    image: '/src/assets/images/cake_belgian_chocolate_1796817345138.jpg',
  },
];

export function HeritagePage({ onNavigate }: HeritagePageProps) {
  const [selectedYear, setSelectedYear] = useState<string>(HERITAGE_MILESTONES[1].year);

  const activeMilestone =
    HERITAGE_MILESTONES.find((m) => m.year === selectedYear) ?? HERITAGE_MILESTONES[0];

  return (
    <div className="bg-[#FFFFFF]">
      {/* Breadcrumb */}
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
          <span>Our Heritage Since 1950</span>
        </div>
      </div>

      {/* Hero Narrative */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00]">
                St. John Building · Rahat Market, Lahore Cantt
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1715] leading-[1.08] text-balance">
                A family promise kept since 1950.
              </h1>
              <p className="text-base text-[#5C5349] leading-relaxed">
                After relocating from Makori to Lahore in 1947, {BRAND_CONTACT.founders} established Rahat Bakery in 1950 at St. John Building in Lahore Cantt—a landmark corner now celebrated across the city as Rahat Market.
              </p>
              <p className="text-sm sm:text-base text-[#5C5349] leading-relaxed">
                Registered under Pakistan&rsquo;s Trade Mark Act in 1977 and led today by CEO {BRAND_CONTACT.ceo}, Rahat Since 1950 serves more than 30,000 guests daily across 40+ domestic outlets in Punjab and KPK alongside international kitchens in Canada, the United States, and the UAE.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="px-5 py-3 min-h-[44px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E1116] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Order Heritage Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('outlets')}
                className="px-5 py-3 min-h-[44px] rounded-lg border border-[#E8D49E] bg-white text-[#1A1715] text-sm font-semibold hover:bg-[#FFF8DF] transition-colors cursor-pointer"
              >
                Explore 40+ Outlets
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#EFE3C2] bg-[#FFF8DF]">
              <img
                src="/src/assets/images/biscuits_almond_rusk_1796817346687.jpg"
                alt="Traditional Almond Biscuits, Nan Khatai, and Cake Rusk baked at Rahat Since 1950"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-14 bg-[#FFF8DF] border-t border-b border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-1.5">
              Interactive Chronicle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
              Milestones Through the Decades
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {HERITAGE_MILESTONES.map((milestone) => {
              const active = milestone.year === selectedYear;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  onClick={() => setSelectedYear(milestone.year)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C4161C] border-[#C4161C] text-[#FFFFFF]'
                      : 'bg-white border-[#EFE3C2] text-[#1A1715] hover:border-[#D9B65B]'
                  }`}
                >
                  <div
                    className={`font-display text-2xl font-bold tabular-nums ${
                      active ? 'text-[#FFFFFF]' : 'text-[#9A5D00]'
                    }`}
                  >
                    {milestone.year}
                  </div>
                  <div
                    className={`mt-1 text-xs font-medium line-clamp-1 ${
                      active ? 'text-[#FFFFFF]/85' : 'text-[#5C5349]'
                    }`}
                  >
                    {milestone.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#EFE3C2] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="font-display text-3xl font-bold text-[#9A5D00] tabular-nums">
                {activeMilestone.year}
              </div>
              <h3 className="text-xl font-semibold text-[#1A1715]">
                {activeMilestone.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5C5349] leading-relaxed">
                {activeMilestone.summary}
              </p>
            </div>
            <div className="text-xs text-[#5C5349] shrink-0 border-t md:border-t-0 md:border-l border-[#EFE3C2] pt-4 md:pt-0 md:pl-6 space-y-1">
              <div className="font-semibold text-[#1A1715]">Leadership</div>
              <div>Founder: Muhammad Idrees Chaudhry</div>
              <div>CEO: {BRAND_CONTACT.ceo}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Craftsmanship Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-1.5">
            Kitchen Standards
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
            Four Disciplines Behind Every Batch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white border border-[#EFE3C2] rounded-xl overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-48 aspect-[4/3] sm:aspect-auto shrink-0 bg-[#FFF8DF] overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-center space-y-2">
                <div className="font-display text-lg font-bold text-[#9A5D00] tabular-nums">
                  {pillar.index}
                </div>
                <h3 className="text-lg font-semibold text-[#1A1715]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5C5349] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
