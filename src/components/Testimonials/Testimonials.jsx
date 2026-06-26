import React, { useEffect, useRef, useState } from 'react';

// Sub-component for individual animated stat counters
const StatCounter = ({ endValue, suffix, label, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;

          // Standard JS math parsing (handles decimals like 99.99 or whole numbers like 50)
          const end = parseFloat(endValue);
          const isDecimal = endValue.includes('.');
          
          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // Ease-out quad formula
            const easeProgress = progress * (2 - progress);
            const currentValue = easeProgress * end;
            
            if (isDecimal) {
              setCount(currentValue.toFixed(2));
            } else {
              setCount(Math.floor(currentValue));
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(endValue); // Ensure we end up at exactly the target text
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) observer.unobserve(elementRef.current);
    };
  }, [endValue, duration]);

  return (
    <div ref={elementRef} className="flex flex-col items-center">
      <span className="text-4xl sm:text-5xl font-mono font-bold text-white mb-2 text-glow">
        {count}
        <span className="text-forsythia font-sans">{suffix}</span>
      </span>
      <span className="font-sans text-xs sm:text-sm text-arctic-powder/55 uppercase tracking-wider text-center">
        {label}
      </span>
    </div>
  );
};

const Testimonials = () => {
  const logos = [
    { name: 'OmniData', symbol: '⌘' },
    { name: 'AetherFlow', symbol: '❖' },
    { name: 'QuantumDB', symbol: '⎔' },
    { name: 'VortexLabs', symbol: '✦' },
    { name: 'NovaSystems', symbol: '▲' },
    { name: 'ApexAI', symbol: '◈' }
  ];

  const testimonials = [
    {
      quote: "NeuroFlux has completely redefined our ingestion speeds. What used to take our data team weeks of custom ETL scripting now happens automatically in real-time. The ML ML nodes are a complete game-changer.",
      name: "Marcus Vance",
      role: "VP of Engineering, OmniData",
      avatar: "MV",
      glowColor: "from-forsythia/10 to-transparent"
    },
    {
      quote: "The Bento-to-Accordion UI is extremely responsive, but the backend performance of the Rust-powered core is the real winner. Our sync latency dropped from 12 minutes to under 15ms instantly.",
      name: "Sophia Chen",
      role: "Lead Data Architect, VortexLabs",
      avatar: "SC",
      glowColor: "from-deep-saffron/10 to-transparent"
    },
    {
      quote: "Implementing sovereign compliance and governance was a major compliance bottleneck. With NeuroFlux's built-in auditing nodes, we passed compliance standards automatically.",
      name: "Liam O'Connor",
      role: "Chief Technology Officer, ApexAI",
      avatar: "LO",
      glowColor: "from-nocturnal-expedition/20 to-transparent"
    }
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-oceanic-noir overflow-hidden border-t border-white/5">
      {/* Background Orbs */}
      <div className="absolute top-[20%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-deep-saffron/5 radial-blur-orb animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-nocturnal-expedition/10 radial-blur-orb animate-pulse-slow" style={{ animationDelay: '3s' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Client Logos Carousel Section */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-arctic-powder/45 uppercase tracking-widest mb-8">
            Empowering data teams at leading technologies
          </p>
          
          {/* Scrolling Container */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)] py-4">
            <div className="flex gap-16 w-max animate-scroll">
              {/* Duplicate the array twice to create seamless loop */}
              {[...logos, ...logos, ...logos].map((logo, idx) => (
                <div key={idx} className="flex items-center gap-2 grayscale opacity-45 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                  <span className="text-2xl text-forsythia font-bold">{logo.symbol}</span>
                  <span className="font-sans font-extrabold text-lg text-white tracking-tight">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full h-[1px] bg-white/5 my-16"></div>

        {/* Counter Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 justify-center items-center py-8 mb-24 max-w-4xl mx-auto">
          <StatCounter endValue="50" suffix="K+" label="Active Integrations" />
          <StatCounter endValue="99.99" suffix="%" label="System Uptime SLA" />
          <StatCounter endValue="120" suffix="+" label="Regions Deployed" />
        </div>

        {/* Testimonials Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-forsythia uppercase mb-3">Validation</h2>
          <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Trusted by Builders Worldwide
          </h3>
          <p className="font-sans text-arctic-powder/70 text-base leading-relaxed">
            Read how data engineers, systems architects, and technical leaders leverage NeuroFlux to accelerate decisions.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch w-full">
          {testimonials.map((test, idx) => (
            <div 
              key={test.name}
              className="relative p-[1px] rounded-2xl bg-gradient-to-b from-white/5 to-white/10 hover:from-forsythia/25 hover:to-deep-saffron/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-nocturnal-expedition/10 group flex flex-col justify-between"
            >
              {/* Internal card wrap */}
              <div className="relative z-10 h-full w-full bg-oceanic-noir rounded-2xl p-8 flex flex-col justify-between overflow-hidden">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${test.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
                
                {/* Quote Content */}
                <div className="relative z-10">
                  {/* Quote SVG */}
                  <svg className="w-8 h-8 text-forsythia/20 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.988zm-12 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="font-sans text-sm text-arctic-powder/80 leading-relaxed italic mb-8">
                    "{test.quote}"
                  </p>
                </div>

                {/* Profile Details */}
                <div className="relative z-10 flex items-center gap-4 mt-auto border-t border-white/5 pt-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-nocturnal-expedition to-oceanic-noir border border-white/10 flex items-center justify-center font-mono font-bold text-sm text-forsythia shadow-md">
                    {test.avatar}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-white group-hover:text-forsythia transition-colors duration-200">
                      {test.name}
                    </h4>
                    <p className="font-sans text-[11px] text-arctic-powder/55 uppercase tracking-wide">
                      {test.role}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
