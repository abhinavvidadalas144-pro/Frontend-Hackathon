import React, { useRef } from 'react';
import ThreeCanvas from '../UI/ThreeCanvas';

const Hero = () => {
  const primaryBtnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!primaryBtnRef.current) return;
    const rect = primaryBtnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    primaryBtnRef.current.style.setProperty('--mouse-x', `${x}px`);
    primaryBtnRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handlePrimaryCtaClick = () => {
    console.log('Start for Free clicked');
    alert('Start for Free - Redirecting to sign-up page...');
    // window.location.href = '/signup';
  };

  const handleSecondaryCtaClick = () => {
    console.log('Book a Demo clicked');
    alert('Book a Demo - Scheduling demo call...');
    // window.location.href = '/demo';
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-oceanic-noir overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow Blobs */}
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-nocturnal-expedition radial-blur-orb animate-pulse-slow"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-deep-saffron/10 radial-blur-orb animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] left-[45%] w-[30vw] h-[30vw] rounded-full bg-forsythia/10 radial-blur-orb animate-pulse-slow" style={{ animationDelay: '4s' }}></div>

      {/* Floating Particle Elements (CSS-only) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/10 w-2 h-2 bg-forsythia rounded-full blur-[1px] animate-float opacity-30"></div>
        <div className="absolute top-2/3 left-1/4 w-3.5 h-3.5 bg-deep-saffron rounded-full blur-[2px] animate-float-delayed opacity-20"></div>
        <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 bg-mystic-mint rounded-full blur-[1px] animate-float opacity-40" style={{ animationDuration: '9s' }}></div>
        <div className="absolute top-3/4 right-1/10 w-4 h-4 bg-nocturnal-expedition rounded-full blur-[2px] animate-float-delayed opacity-50" style={{ animationDuration: '12s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Version Badge */}
            <div 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono font-medium text-forsythia mb-6 hover:border-forsythia/30 transition-colors duration-300"
              style={{ animation: 'reveal 0.6s ease-out' }}
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forsythia opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-forsythia"></span>
              </span>
              NeuroFlux V3.1 - Agentic Pipelines Available
            </div>

            {/* Main Heading */}
            <h1 
              className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.1] mb-6"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) both' }}
            >
              Transform Data <br className="hidden sm:inline" />
              Into <span className="text-gradient text-glow">Decisions.</span>
            </h1>

            {/* Sub-headline */}
            <p 
              className="text-base sm:text-lg text-arctic-powder/75 font-sans font-normal max-w-xl mb-8 leading-relaxed"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both' }}
            >
              NeuroFlux is a premium, high-performance data automation platform powered by next-generation neural nodes. Connect data sources, automate workflows, and extract actionable insights instantly.
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both' }}
            >
              {/* Primary CTA */}
              <button
                ref={primaryBtnRef}
                onMouseMove={handleMouseMove}
                onClick={handlePrimaryCtaClick}
                className="relative px-8 py-4 rounded-xl font-sans font-semibold text-base text-oceanic-noir bg-forsythia overflow-hidden transition-all duration-300 shadow-[0_0_30px_rgba(255,200,1,0.25)] hover:shadow-[0_0_35px_rgba(255,200,1,0.5)] hover:scale-[1.03] active:scale-[0.98] group flex items-center justify-center gap-2 button-3d"
                style={{
                  backgroundImage: 'radial-gradient(circle 80px at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 153, 50, 0.5) 0%, transparent 100%)'
                }}
              >
                Start for Free
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              {/* Secondary CTA */}
              <button 
                onClick={handleSecondaryCtaClick}
                className="px-8 py-4 rounded-xl font-sans font-semibold text-base text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 backdrop-blur-md button-3d group"
              >
                Book a Demo
                <svg className="w-5 h-5 text-white/50 transition-all duration-300 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>

            {/* Watch Demo Link */}
            <button 
              onClick={handleSecondaryCtaClick}
              className="flex items-center gap-2 text-arctic-powder hover:text-white transition-colors duration-200 mb-12 font-sans text-sm"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both' }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              Watch demo
            </button>

            {/* Quick trust metrics */}
            <div 
              className="grid grid-cols-3 gap-6 sm:gap-8 border-t border-white/5 pt-8 w-full max-w-xl"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both' }}
            >
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-white">99.9%</p>
                <p className="text-xs font-sans text-arctic-powder/55 uppercase tracking-wider mt-1">Uptime SLA</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-white">&lt; 15ms</p>
                <p className="text-xs font-sans text-arctic-powder/55 uppercase tracking-wider mt-1">Sync Latency</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-white">Zero</p>
                <p className="text-xs font-sans text-arctic-powder/55 uppercase tracking-wider mt-1">Data Leaks</p>
              </div>
            </div>

            {/* Social Proof Section */}
            <div 
              className="mt-12 pt-8 border-t border-white/5 w-full max-w-xl"
              style={{ animation: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both' }}
            >
              <div className="flex items-center gap-4 mb-4">
                {/* Avatar Stack */}
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-forsythia to-deep-saffron border border-white/20 flex items-center justify-center text-xs font-bold text-white">A</div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-nocturnal-expedition to-mystic-mint border border-white/20 flex items-center justify-center text-xs font-bold text-white">B</div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-deep-saffron to-forsythia border border-white/20 flex items-center justify-center text-xs font-bold text-white">C</div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-mystic-mint to-nocturnal-expedition border border-white/20 flex items-center justify-center text-xs font-bold text-white">D</div>
                </div>
                <p className="text-sm font-sans text-arctic-powder">
                  <span className="text-white font-semibold">Trusted by 50,000+ builders</span>
                </p>
              </div>
              
              {/* Compliance Badges */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-mono text-arctic-powder/70">SOC 2</span>
                <span className="text-arctic-powder/50">·</span>
                <span className="text-xs font-mono text-arctic-powder/70">GDPR</span>
                <span className="text-arctic-powder/50">·</span>
                <span className="text-xs font-mono text-arctic-powder/70">ISO 27001</span>
              </div>
            </div>
          </div>

          {/* Hero Right Canvas Container */}
          <div 
            className="lg:col-span-5 relative w-full flex items-center justify-center"
            style={{ animation: 'reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' }}
          >
            {/* Visual background glow panel behind Three.js canvas */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-nocturnal-expedition/20 via-forsythia/5 to-transparent blur-3xl -z-10 animate-pulse-slow"></div>
            
            {/* Floating status overlays */}
            <div className="pointer-events-none absolute top-6 left-6 rounded-3xl bg-oceanic-noir/90 border border-white/10 px-4 py-3 shadow-[0_16px_60px_rgba(0,0,0,0.35)] backdrop-blur-lg text-sm text-white/85">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-forsythia"></span>
                Latency
              </div>
              <div className="font-mono text-lg font-semibold text-white">12ms</div>
            </div>
            <div className="pointer-events-none absolute top-10 right-6 rounded-3xl bg-oceanic-noir/85 border border-white/10 px-4 py-3 shadow-[0_16px_60px_rgba(0,0,0,0.35)] backdrop-blur-lg text-sm text-white/85">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-deep-saffron"></span>
                Throughput
              </div>
              <div className="font-mono text-lg font-semibold text-forsythia">+342%</div>
            </div>
            <div className="pointer-events-none absolute bottom-24 left-6 rounded-3xl bg-oceanic-noir/90 border border-white/10 px-4 py-3 shadow-[0_16px_60px_rgba(0,0,0,0.35)] backdrop-blur-lg text-sm text-white/85 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-forsythia animate-pulse"></span>
              Agent Reasoning...
            </div>
            <div className="pointer-events-none absolute bottom-8 right-10 rounded-3xl bg-oceanic-noir/90 border border-white/10 px-4 py-3 shadow-[0_16px_60px_rgba(0,0,0,0.35)] backdrop-blur-lg text-sm text-white/85">
              <div className="font-mono text-lg font-semibold text-white">99.99%</div>
              <div className="text-xs text-arctic-powder/70 uppercase tracking-[0.15em] mt-1">Uptime</div>
            </div>

            {/* Float container for 3D orb */}
            <div className="w-full h-full animate-float">
              <ThreeCanvas />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
