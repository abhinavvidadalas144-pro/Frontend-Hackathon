import React, { useState } from 'react';
import FloatingOrb3D from '../UI/FloatingOrb3D';

const Features = () => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);

  const featuresData = [
    {
      title: 'Real-time Neural Sync',
      description: 'Streamline ingestion pipelines with neural nodes that automatically adapt to schema modifications and synchronize multi-source systems in less than 15 milliseconds.',
      badge: 'Latency-Optimized',
      icon: (
        <svg className="w-8 h-8 text-forsythia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bgGlow: 'from-forsythia/10 to-transparent',
      gridClass: 'lg:col-span-8',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Animated node lines */}
          <div className="flex items-center gap-8 z-10">
            <div className="w-10 h-10 rounded-lg bg-nocturnal-expedition flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(17,76,90,0.5)]">
              <span className="font-mono text-xs text-mystic-mint">DB</span>
            </div>
            <div className="relative w-24 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-transparent via-forsythia to-transparent animate-scroll" style={{ animationDuration: '2s' }}></div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-forsythia to-deep-saffron flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(255,200,1,0.4)]">
              <span className="font-mono text-sm text-oceanic-noir font-bold">⚡</span>
            </div>
            <div className="relative w-24 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-transparent via-deep-saffron to-transparent animate-scroll animate-float-delayed" style={{ animationDuration: '2.5s' }}></div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-nocturnal-expedition flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(17,76,90,0.5)]">
              <span className="font-mono text-xs text-mystic-mint">API</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Quantum Pipelines',
      description: 'Zero-configuration workflow queues that distribute computational workloads over localized shards for optimized linear scaling.',
      badge: 'Scalability',
      icon: (
        <svg className="w-8 h-8 text-deep-saffron" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      bgGlow: 'from-deep-saffron/10 to-transparent',
      gridClass: 'lg:col-span-4',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Animated floating node */}
          <div className="relative w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-oceanic-noir/50 shadow-inner animate-float">
            <div className="absolute inset-2 rounded-full border border-dashed border-deep-saffron/30 animate-spin" style={{ animationDuration: '10s' }}></div>
            <div className="w-6 h-6 rounded-full bg-deep-saffron/80 animate-pulse"></div>
          </div>
        </div>
      )
    },
    {
      title: 'Dynamic Adapters',
      description: 'Connect instantly to hundreds of SaaS platforms, data hubs, and warehouses with hot-swappable plugins that initialize in zero-time.',
      badge: 'Hot-Swappable',
      icon: (
        <svg className="w-8 h-8 text-mystic-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      bgGlow: 'from-mystic-mint/10 to-transparent',
      gridClass: 'lg:col-span-4',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Interlocking modules animation */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center animate-pulse"><span className="text-white/50 text-xs font-mono">X</span></div>
            <div className="w-10 h-10 rounded-lg bg-mystic-mint flex items-center justify-center border border-white/20 text-oceanic-noir font-bold animate-float"><span className="text-xs">⚡</span></div>
            <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}><span className="text-white/50 text-xs font-mono">Y</span></div>
          </div>
        </div>
      )
    },
    {
      title: 'Automated Governance',
      description: 'Advanced data classification, anomaly detection, automated auditing, and compliance matching built natively into your pipeline nodes.',
      badge: 'Native Compliance',
      icon: (
        <svg className="w-8 h-8 text-nocturnal-expedition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      bgGlow: 'from-nocturnal-expedition/20 to-transparent',
      gridClass: 'lg:col-span-8',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Animated radar scanning */}
          <div className="relative w-24 h-24 rounded-full border border-white/5 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-nocturnal-expedition/30 animate-ping"></div>
            <div className="absolute inset-4 rounded-full border border-nocturnal-expedition/20"></div>
            <div className="w-10 h-10 rounded-full bg-nocturnal-expedition/35 border border-nocturnal-expedition flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-mystic-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
              </svg>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Flux Engine Performance',
      description: 'Powered by a highly parallelized Rust core that optimizes execution graphs dynamically to process petabytes without memory leaks.',
      badge: 'Rust-Powered Core',
      icon: (
        <svg className="w-8 h-8 text-forsythia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      bgGlow: 'from-forsythia/10 to-transparent',
      gridClass: 'lg:col-span-6',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Animated bar graph spikes */}
          <div className="flex items-end gap-2 w-full max-w-[200px] h-16">
            <div className="w-4 bg-white/5 border border-white/10 rounded-t h-[40%] transition-all duration-300"></div>
            <div className="w-4 bg-white/5 border border-white/10 rounded-t h-[60%] transition-all duration-300"></div>
            <div className="w-4 bg-nocturnal-expedition border border-white/10 rounded-t h-[80%] transition-all duration-300"></div>
            <div className="w-4 bg-gradient-to-t from-deep-saffron to-forsythia rounded-t h-[95%] animate-pulse"></div>
            <div className="w-4 bg-nocturnal-expedition border border-white/10 rounded-t h-[55%] transition-all duration-300"></div>
            <div className="w-4 bg-white/5 border border-white/10 rounded-t h-[30%] transition-all duration-300"></div>
          </div>
        </div>
      )
    },
    {
      title: 'Predictive Analytics Node',
      description: 'Model future outcomes directly inside the pipeline. Train, test, and run predictive machine learning modules with a mouse click.',
      badge: 'ML Nodes',
      icon: (
        <svg className="w-8 h-8 text-deep-saffron" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      bgGlow: 'from-deep-saffron/10 to-transparent',
      gridClass: 'lg:col-span-6',
      illustration: (
        <div className="relative w-full h-32 mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white/2.5">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          {/* Animated prediction curve */}
          <svg className="w-48 h-16 text-deep-saffron/30" viewBox="0 0 100 30" fill="none">
            <path d="M0,25 Q15,5 30,20 T60,5 T90,20 L100,0" stroke="rgba(241, 246, 244, 0.1)" strokeWidth="1" />
            <path d="M0,25 Q15,5 30,20 T60,5 T90,20" stroke="url(#gradient-line)" strokeWidth="2" strokeLinecap="round" className="animate-pulse" />
            <defs>
              <linearGradient id="gradient-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FF9932" />
                <stop offset="100%" stopColor="#FFC801" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="20" r="3" fill="#FFC801" className="animate-ping" />
          </svg>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="relative py-24 bg-oceanic-noir overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[30%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-nocturnal-expedition/15 radial-blur-orb animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-forsythia uppercase mb-3">Core Engine</h2>
          <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Autonomous Pipelines for Modern Data
          </h3>
          <p className="font-sans text-arctic-powder/70 text-base sm:text-lg leading-relaxed">
            Eliminate complex ETL writing. NeuroFlux orchestrates data automatically so you can focus on building intelligent features.
          </p>
        </div>

        {/* Desktop Bento Grid Layout */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
          {featuresData.map((feature, idx) => {
            const isActive = activeFeatureIndex === idx;
            return (
              <button
                key={feature.title}
                onClick={() => setActiveFeatureIndex(isActive ? -1 : idx)}
                onMouseEnter={() => setActiveFeatureIndex(idx)}
                className={`group relative rounded-2xl p-[1px] bg-gradient-to-b from-white/5 to-white/10 hover:from-forsythia/30 hover:to-deep-saffron/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-forsythia/5 card-3d ${feature.gridClass} text-left focus:outline-none`}
              >
                {/* Background glow when active/hovered */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
                
                {/* Main Card Content */}
                <div className="relative z-10 h-full w-full bg-oceanic-noir rounded-2xl p-8 flex flex-col justify-between overflow-hidden">
                  <div className="w-full">
                    {/* Top line with Icon and Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white/2.5 border border-white/5 flex items-center justify-center shadow-inner group-hover:border-forsythia/20 group-hover:bg-white/5 transition-all duration-300">
                        {feature.icon}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-arctic-powder/45 bg-white/2.5 border border-white/5 px-2.5 py-1 rounded-md">
                        {feature.badge}
                      </span>
                    </div>

                    {/* Titles & Copy */}
                    <h4 className="font-sans font-bold text-xl text-white group-hover:text-forsythia transition-colors duration-300 mb-3">
                      {feature.title}
                    </h4>
                    <p className="font-sans text-sm text-arctic-powder/70 leading-relaxed max-w-xl">
                      {feature.description}
                    </p>
                  </div>

                  {/* Micro-illustration */}
                  {feature.illustration}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Accordion Layout (Visible on mobile only) */}
        <div className="md:hidden flex flex-col gap-4 w-full">
          {featuresData.map((feature, idx) => {
            const isOpen = activeFeatureIndex === idx;
            return (
              <div 
                key={feature.title}
                className="w-full rounded-xl border border-white/10 bg-oceanic-noir/50 overflow-hidden transition-all duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setActiveFeatureIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-base transition-colors duration-200 ${isOpen ? 'text-forsythia' : 'text-white'}`}>
                        {feature.title}
                      </h4>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-arctic-powder/55">
                        {feature.badge}
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <svg 
                      className={`w-4 h-4 text-arctic-powder/70 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Content Panel */}
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[380px] border-t border-white/5 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="p-5 flex flex-col gap-4 bg-oceanic-noir/80">
                    <p className="font-sans text-sm text-arctic-powder/75 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    {/* Render the illustration inside the accordion panel */}
                    <div className="scale-95 origin-top">
                      {feature.illustration}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
