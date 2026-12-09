import { useMemo, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Mail, MapPin, Phone, Search } from 'lucide-react';
import { BRANCHES, BRAND_CONTACT } from '../data/menuData';
import { PageRoute } from '../components/TopBar';

interface OutletsPageProps {
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onNavigate: (page: PageRoute) => void;
}

type RegionFilter = 'All' | 'Lahore' | 'Punjab & KPK' | 'International';

export function OutletsPage({
  selectedBranchId,
  onSelectBranch,
  onNavigate,
}: OutletsPageProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');
  const [query, setQuery] = useState('');

  // Franchise Application State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [targetCity, setTargetCity] = useState('');
  const [formatType, setFormatType] = useState('Flagship Bakery & Kitchen');
  const [notes, setNotes] = useState('');
  const [franchiseRef, setFranchiseRef] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  const filteredOutlets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      if (regionFilter !== 'All' && b.region !== regionFilter) return false;
      if (q) {
        const hay = `${b.name} ${b.area} ${b.address} ${b.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [regionFilter, query]);

  const handleSubmitFranchise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim() || !applicantPhone.trim() || !targetCity.trim()) {
      setFormError('Please complete your name, email, phone, and target city or country.');
      return;
    }
    setFormError('');
    setFranchiseRef(`FRN-1950-${Math.floor(100 + Math.random() * 900)}`);
  };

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
          <span>Outlets, Head Office &amp; Franchising</span>
        </div>
      </div>

      {/* Store Locator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EFE3C2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-2">
              40+ Outlets Across Pakistan &amp; Global Hubs
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1715] text-balance">
              Domestic &amp; International Outlets
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C5349]">
              Select any Lahore kitchen to route your online order directly to that branch, or browse our national and international flagship locations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8E857B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by city, street, or area..."
                aria-label="Search outlets"
                className="pl-9 pr-4 py-2.5 min-h-[42px] rounded-lg border border-[#E8D49E] bg-white text-sm text-[#1A1715] focus:outline-none focus:border-[#C4161C]"
              />
            </div>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="py-6 flex flex-wrap items-center gap-2">
          {(['All', 'Lahore', 'Punjab & KPK', 'International'] as const).map((region) => {
            const active = regionFilter === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#C4161C] text-[#FFFFFF] border-[#C4161C]'
                    : 'bg-white text-[#5C5349] border-[#EFE3C2] hover:border-[#D9B65B] hover:text-[#1A1715]'
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Outlets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOutlets.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            return (
              <div
                key={branch.id}
                className={`p-6 rounded-xl border bg-white flex flex-col justify-between gap-5 transition-all ${
                  isSelected
                    ? 'border-[#C4161C] shadow-sm'
                    : 'border-[#EFE3C2] hover:border-[#D9B65B]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#9A5D00]">
                      {branch.region} · {branch.area}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#C4161C]">
                        <Check className="w-3.5 h-3.5" />
                        <span>Active Kitchen</span>
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-semibold text-[#1A1715]">
                    {branch.name}
                  </h2>
                  <p className="text-xs text-[#5C5349] leading-relaxed flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9A5D00] shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="text-xs text-[#5C5349] tabular-nums flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#9A5D00] shrink-0" />
                    <span>{branch.phone}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-[#FFF3C7] flex items-center justify-between gap-3">
                  <div className="text-xs text-[#5C5349] tabular-nums">
                    <div>{branch.hours}</div>
                    <div className="font-medium text-[#1A1715]">{branch.deliveryEta}</div>
                  </div>
                  {branch.canOrderOnline ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectBranch(branch.id);
                        onNavigate('menu');
                      }}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#C4161C] text-[#FFFFFF]'
                          : 'border border-[#E8D49E] bg-[#FFFFFF] text-[#1A1715] hover:bg-[#FFF8DF]'
                      }`}
                    >
                      {isSelected ? 'Order from Branch' : 'Set & Order'}
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-[#5C5349]">
                      Walk-In &amp; Local
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Head Office Contact & Franchise Application */}
      <section className="py-14 sm:py-20 bg-[#FFF8DF] border-t border-[#EFE3C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Head Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A5D00] mb-1.5">
                Corporate &amp; Customer Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715]">
                Head Office &amp; Franchise Partnerships
              </h2>
              <p className="mt-2.5 text-sm text-[#5C5349] leading-relaxed">
                Partner with Rahat Since 1950 to bring our 75-year heritage bakery, mithai, and kitchen catalog to your city—domestically across Pakistan or internationally.
              </p>
            </div>

            <div className="bg-white border border-[#EFE3C2] rounded-xl p-6 space-y-4 text-sm">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9A5D00]">
                  Head Office
                </div>
                <p className="text-[#1A1715] font-medium">
                  {BRAND_CONTACT.headOffice}
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#FFF3C7]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9A5D00]">
                  Direct Telephone Lines
                </div>
                <div className="space-y-0.5 tabular-nums text-[#1A1715]">
                  {BRAND_CONTACT.phones.map((phone) => (
                    <div key={phone}>{phone}</div>
                  ))}
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#FFF3C7]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9A5D00]">
                  Official Email
                </div>
                <p className="inline-flex items-center gap-2 text-[#1A1715] font-medium">
                  <Mail className="w-4 h-4 text-[#9A5D00]" />
                  <span>{BRAND_CONTACT.email}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Franchise Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#EFE3C2] rounded-xl p-6 sm:p-8">
            {franchiseRef ? (
              <div className="py-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#C4161C] font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Franchise Inquiry Submitted ({franchiseRef})</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1A1715]">
                  Thank you, {applicantName}.
                </h3>
                <p className="text-sm text-[#5C5349] leading-relaxed">
                  Our Rahat Market expansion team has logged your {formatType} proposal for <strong>{targetCity}</strong> and will follow up via {applicantEmail} or {applicantPhone}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFranchiseRef(null);
                    setApplicantName('');
                    setApplicantEmail('');
                    setApplicantPhone('');
                    setTargetCity('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#C4161C] text-[#FFFFFF] text-xs font-semibold hover:bg-[#9E1116] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitFranchise} className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1A1715]">
                    Franchise &amp; Partnership Application
                  </h3>
                  <p className="text-xs text-[#5C5349] mt-1">
                    Share your target territory and preferred format for review by our management office.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="frn-name"
                      className="block text-xs font-semibold text-[#1A1715] mb-1"
                    >
                      Applicant Full Name
                    </label>
                    <input
                      id="frn-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g., Usman Chaudhry"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="frn-email"
                      className="block text-xs font-semibold text-[#1A1715] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="frn-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="frn-phone"
                      className="block text-xs font-semibold text-[#1A1715] mb-1"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="frn-phone"
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="frn-city"
                      className="block text-xs font-semibold text-[#1A1715] mb-1"
                    >
                      Target City / Country
                    </label>
                    <input
                      id="frn-city"
                      type="text"
                      value={targetCity}
                      onChange={(e) => setTargetCity(e.target.value)}
                      placeholder="e.g., Multan / London / Mississauga"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="frn-format"
                    className="block text-xs font-semibold text-[#1A1715] mb-1"
                  >
                    Outlet Format
                  </label>
                  <select
                    id="frn-format"
                    value={formatType}
                    onChange={(e) => setFormatType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                  >
                    <option value="Flagship Bakery & Kitchen">Flagship Bakery &amp; Kitchen</option>
                    <option value="Express Retail Bakery">Express Retail Bakery</option>
                    <option value="International Master Franchise">International Master Franchise</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="frn-notes"
                    className="block text-xs font-semibold text-[#1A1715] mb-1"
                  >
                    Location &amp; Experience Notes (Optional)
                  </label>
                  <textarea
                    id="frn-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share property size, retail background, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D49E] bg-[#FFFFFF] text-sm text-[#1A1715]"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-[#9B2C2C] bg-[#FFF5F5] border border-[#FED7D7] px-3 py-2 rounded-lg">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-lg bg-[#C4161C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E1116] transition-colors cursor-pointer"
                >
                  Submit Franchise Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
