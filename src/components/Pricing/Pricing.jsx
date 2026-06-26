import React, { useState, useEffect, useRef, memo } from 'react';

// 1. Decoupled Pub/Sub Store for Pricing State
class PricingStore {
  constructor() {
    this.listeners = new Set();
    this.state = {
      billing: 'monthly', // 'monthly' | 'annual'
      currency: 'USD',    // 'USD' | 'EUR' | 'INR'
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach((listener) => listener(this.state));
  }

  getState() {
    return this.state;
  }
}

const pricingStore = new PricingStore();

// 2. Custom hooks to subscribe specifically to pricing state updates
const usePricingState = () => {
  const [state, setState] = useState(pricingStore.getState());

  useEffect(() => {
    return pricingStore.subscribe(setState);
  }, []);

  return state;
};

// 3. Pricing Configuration
const PLANS_CONFIG = [
  {
    key: 'starter',
    name: 'Starter',
    description: 'Perfect for small teams and developers starting out with automation.',
    features: [
      'Up to 10 active pipelines',
      '15-minute sync interval',
      'Community support',
      'Basic error analytics'
    ],
    recommended: false,
    basePriceMonthlyUSD: 19,
    rates: { USD: 1, EUR: 0.92, INR: 83 },
    symbols: { USD: '$', EUR: '€', INR: '₹' }
  },
  {
    key: 'pro',
    name: 'Professional',
    description: 'Advanced data operations for growing systems and high-throughput pipelines.',
    features: [
      'Unlimited active pipelines',
      'Real-time (<15ms) sync latency',
      'Priority 24/7 support',
      'Advanced anomaly detection',
      'Custom webhooks & alerts',
      'ML predictive nodes (5 models)'
    ],
    recommended: true,
    basePriceMonthlyUSD: 49,
    rates: { USD: 1, EUR: 0.92, INR: 83 },
    symbols: { USD: '$', EUR: '€', INR: '₹' }
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    description: 'Custom setups, full dedicated clusters, and sovereign data governance.',
    features: [
      'Dedicated cluster deployments',
      'Zero sync latency SLA',
      'Dedicated Account Engineer',
      'Fully automated compliance auditing',
      'Custom predictive model training',
      'SLA-backed 99.99% uptime guarantee'
    ],
    recommended: false,
    basePriceMonthlyUSD: 149,
    rates: { USD: 1, EUR: 0.92, INR: 83 },
    symbols: { USD: '$', EUR: '€', INR: '₹' }
  }
];

// 4. Isolated Price Text Component that re-renders INDEPENDENTLY
const DynamicPriceLabel = ({ basePriceUSD, rates, symbols }) => {
  const { billing, currency } = usePricingState();

  // Dynamic calculations:
  // Annual price gets 20% discount (0.8 multiplier)
  const discountMultiplier = billing === 'annual' ? 0.8 : 1.0;
  const rate = rates[currency] || 1;
  const symbol = symbols[currency] || '$';
  
  // Calculate price per month
  const rawPricePerMonth = basePriceUSD * rate * discountMultiplier;
  // Round to nearest integer for clean SaaS pricing display
  const pricePerMonth = Math.round(rawPricePerMonth);
  
  // Calculate annual lump sum
  const annualTotal = Math.round(rawPricePerMonth * 12);

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl sm:text-5xl font-mono font-bold text-white transition-all duration-300">
          {symbol}{pricePerMonth.toLocaleString()}
        </span>
        <span className="text-arctic-powder/55 text-sm font-sans">/mo</span>
      </div>
      
      {billing === 'annual' && (
        <span className="text-[11px] font-mono font-medium text-forsythia/90 bg-forsythia/10 px-2 py-0.5 rounded border border-forsythia/15 transition-all duration-300">
          Billed annually ({symbol}{annualTotal.toLocaleString()}/yr)
        </span>
      )}
      {billing === 'monthly' && (
        <span className="text-[11px] font-mono text-transparent select-none">
          Placeholder (maintains card height)
        </span>
      )}
    </div>
  );
};

// 5. Dynamic billing toggle component
const BillingToggle = () => {
  const { billing } = usePricingState();

  const handleToggle = (cycle) => {
    pricingStore.setState({ billing: cycle });
  };

  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-white/2.5 border border-white/5 backdrop-blur-md">
      <button
        onClick={() => handleToggle('monthly')}
        className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 ${
          billing === 'monthly'
            ? 'bg-forsythia text-oceanic-noir shadow-md shadow-forsythia/10'
            : 'text-arctic-powder/60 hover:text-white'
        }`}
      >
        Monthly
      </button>
      <button
        onClick={() => handleToggle('annual')}
        className={`relative px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 flex items-center gap-1.5 ${
          billing === 'annual'
            ? 'bg-forsythia text-oceanic-noir shadow-md shadow-forsythia/10'
            : 'text-arctic-powder/60 hover:text-white'
        }`}
      >
        Annual
        <span className={`px-1.5 py-0.5 rounded text-[8px] font-sans font-bold uppercase ${
          billing === 'annual' ? 'bg-oceanic-noir text-forsythia' : 'bg-forsythia text-oceanic-noir'
        }`}>
          -20%
        </span>
      </button>
    </div>
  );
};

// 6. Dynamic Currency Selector component
const CurrencySelector = () => {
  const { currency } = usePricingState();

  const handleCurrencyChange = (curr) => {
    pricingStore.setState({ currency: curr });
  };

  const currencies = [
    { code: 'USD', name: 'USD ($)' },
    { code: 'EUR', name: 'EUR (€)' },
    { code: 'INR', name: 'INR (₹)' }
  ];

  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-white/2.5 border border-white/5 backdrop-blur-md">
      {currencies.map((curr) => (
        <button
          key={curr.code}
          onClick={() => handleCurrencyChange(curr.code)}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-200 ${
            currency === curr.code
              ? 'bg-white/10 text-white border border-white/15'
              : 'text-arctic-powder/55 hover:text-white border border-transparent'
          }`}
        >
          {curr.code}
        </button>
      ))}
    </div>
  );
};

// 7. Pricing Card Component, MEMOIZED to prevent unnecessary parent re-renders
const PricingCard = memo(({ plan }) => {
  const renderCounter = useRef(0);
  const [hover, setHover] = useState(false);
  renderCounter.current += 1;

  const handleGetStarted = () => {
    const message = `Starting ${plan.name} plan - Redirecting to sign-up...`;
    console.log(message);
    alert(message);
    // window.location.href = '/signup?plan=' + plan.key;
  };

  return (
    <div
      className={`relative flex flex-col justify-between p-[1px] rounded-2xl bg-gradient-to-b transition-all duration-300 hover:-translate-y-1 card-3d ${
        plan.recommended
          ? 'from-forsythia via-deep-saffron to-nocturnal-expedition lg:scale-[1.03] lg:z-10 shadow-[0_15px_40px_rgba(255,200,1,0.12)]'
          : 'from-white/5 to-white/10 hover:from-white/10 hover:to-white/15 shadow-xl'
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Recommended Tag */}
      {plan.recommended && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-mono text-[9px] uppercase font-bold tracking-wider text-oceanic-noir bg-gradient-to-r from-forsythia to-deep-saffron border border-white/20 shadow-md animate-scale-pulse-3d">
          Recommended Plan
        </span>
      )}

      {/* Main card body */}
      <div className={`bg-oceanic-noir rounded-2xl p-8 flex flex-col h-full justify-between overflow-hidden relative transition-all duration-300 ${
        hover ? 'shadow-[0_20px_60px_rgba(255,200,1,0.15)]' : ''
      }`}>
        {/* 3D Shine effect on hover */}
        {hover && (
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)',
            animation: 'pulse-slow 2s ease-in-out infinite'
          }} />
        )}

        <div className="relative z-10">
          {/* Header info */}
          <div className="mb-6">
            <h4 className="font-sans font-bold text-2xl text-white mb-2 transition-colors duration-300">
              {plan.name}
            </h4>
            <p className="font-sans text-xs text-arctic-powder/60 leading-relaxed min-h-[40px]">
              {plan.description}
            </p>
          </div>

          {/* Render-isolated Price Label */}
          <div className="mb-8 min-h-[64px]">
            <DynamicPriceLabel
              basePriceUSD={plan.basePriceMonthlyUSD}
              rates={plan.rates}
              symbols={plan.symbols}
            />
          </div>

          <div className="w-full h-[1px] bg-white/5 mb-8"></div>

          {/* Features Checklist */}
          <ul className="flex flex-col gap-4 mb-8">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-arctic-powder/85">
                <svg className="w-5 h-5 text-forsythia shrink-0 mt-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-sans text-left">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleGetStarted}
          className={`w-full py-4 rounded-xl font-sans font-bold text-sm text-center transition-all duration-200 active:scale-[0.98] button-3d relative overflow-hidden group ${
            plan.recommended
              ? 'text-oceanic-noir bg-forsythia hover:bg-deep-saffron hover:scale-[1.01] shadow-[0_0_20px_rgba(255,200,1,0.2)]'
              : 'text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
          }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {plan.recommended ? 'Start Free Trial' : 'Get Started'}
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </button>

        {/* Developer Render Inspector (displays in tiny text at bottom to verify isolated re-renders) */}
        <div className="text-right mt-3 pointer-events-none select-none">
          <span className="font-mono text-[7px] text-white/10 uppercase tracking-widest">
            Card Renders: {renderCounter.current}
          </span>
        </div>
      </div>
    </div>
  );
});

// 8. Main static/container component
const Pricing = () => {
  return (
    <section id="pricing" className="relative py-24 bg-oceanic-noir overflow-hidden bg-grid-pattern border-t border-white/5">
      {/* Background glowing orb */}
      <div className="absolute bottom-[-10%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-nocturnal-expedition/15 radial-blur-orb animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-forsythia uppercase mb-3">Transparent Plans</h2>
          <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Predictable Pricing for Any Scale
          </h3>
          <p className="font-sans text-arctic-powder/70 text-base sm:text-lg leading-relaxed">
            All plans include a 14-day free trial. Scale seamlessly, cancel anytime.
          </p>
        </div>

        {/* Controls Container (Billing + Currency) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <BillingToggle />
          <CurrencySelector />
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch w-full max-w-6xl mx-auto">
          {PLANS_CONFIG.map((plan) => (
            <PricingCard key={plan.key} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
