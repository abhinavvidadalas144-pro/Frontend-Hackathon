import React, { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const buttonRef = useRef(null);

  // Monitor scroll for solidifying header background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse-responsive glow effect on CTA button
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    buttonRef.current.style.setProperty('--mouse-x', `${x}px`);
    buttonRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleConsoleClick = () => {
    console.log('Launch Console clicked');
    alert('Launch Console - Opening dashboard...');
    // window.location.href = '/console';
  };

  const openSignInModal = () => {
    setEmail('');
    setPassword('');
    setShowSignInModal(true);
  };

  const closeSignInModal = () => {
    setShowSignInModal(false);
  };

  const handleSignInSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      return alert('Please enter both email and password.');
    }
    console.log('Sign in attempt:', { email, password: '••••••••' });
    alert(`Signed in as ${email}. Welcome back!`);
    closeSignInModal();
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#footer' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-oceanic-noir/80 backdrop-blur-lg border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-tr from-nocturnal-expedition to-oceanic-noir border border-white/10 group-hover:border-forsythia/40 transition-colors duration-300">
            <svg 
              className="w-5 h-5 text-forsythia transition-transform duration-500 group-hover:rotate-180" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M12 2L2 7L12 12L22 7L12 2Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M2 17L12 22L22 17" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="opacity-70"
              />
              <path 
                d="M2 12L12 17L22 12" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="opacity-40"
              />
            </svg>
            <div className="absolute inset-0 bg-forsythia/20 blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white group-hover:text-forsythia transition-colors duration-300">
            Neuro<span className="text-deep-saffron">Flux</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-arctic-powder/75 hover:text-forsythia transition-colors duration-200 relative py-2 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-forsythia to-deep-saffron group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={openSignInModal}
            className="px-4 py-2 font-sans font-medium text-sm text-arctic-powder hover:text-white transition-colors duration-200"
          >
            Sign in
          </button>
          <button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onClick={handleConsoleClick}
            className="relative px-5 py-2.5 rounded-lg font-sans font-medium text-sm text-oceanic-noir bg-forsythia overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(255,200,1,0.2)] hover:shadow-[0_0_25px_rgba(255,200,1,0.45)] hover:scale-[1.02] active:scale-[0.98] group button-3d"
            style={{
              backgroundImage: 'radial-gradient(circle 60px at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 153, 50, 0.4) 0%, transparent 100%)'
            }}
          >
            <span className="relative z-10 flex items-center gap-1.5 font-semibold">
              Start free
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-lg text-arctic-powder/80 hover:text-white hover:bg-white/5 transition-all duration-200 focus:outline-none"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-6 flex flex-col justify-around relative">
            <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div 
        className={`fixed inset-0 top-[68px] z-40 bg-oceanic-noir/95 backdrop-blur-xl border-t border-white/5 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-start gap-8 pt-16 px-6 h-full">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-arctic-powder/85 hover:text-forsythia transition-colors duration-200"
              style={{
                animation: isOpen ? `reveal 0.4s ease-out ${idx * 0.08}s both` : 'none'
              }}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsOpen(false);
              openSignInModal();
            }}
            className="w-full py-2 rounded-lg font-medium text-arctic-powder hover:text-white transition-colors duration-200"
            style={{
              animation: isOpen ? `reveal 0.4s ease-out ${navLinks.length * 0.08}s both` : 'none'
            }}
          >
            Sign in
          </button>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-full mt-2 py-4 rounded-xl font-semibold text-oceanic-noir bg-gradient-to-r from-forsythia to-deep-saffron text-center shadow-[0_4px_20px_rgba(255,200,1,0.2)] hover:scale-[1.01] active:scale-[0.99] transition-transform duration-150"
            style={{
              animation: isOpen ? `reveal 0.4s ease-out ${(navLinks.length + 1) * 0.08}s both` : 'none'
            }}
          >
            Start free
          </button>
        </div>
      </div>

      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-oceanic-noir/95 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-white">Sign in to NeuroFlux</h2>
                <p className="mt-1 text-sm text-arctic-powder/70">Use your Gmail credentials to continue.</p>
              </div>
              <button
                onClick={closeSignInModal}
                className="text-arctic-powder/70 hover:text-white transition-colors duration-200"
                aria-label="Close sign in modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSignInSubmit} className="space-y-5">
              <label className="block text-sm text-arctic-powder/80">
                Gmail address
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@gmail.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-forsythia/50 focus:ring-2 focus:ring-forsythia/15"
                  required
                />
              </label>

              <label className="block text-sm text-arctic-powder/80">
                Password
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-forsythia/50 focus:ring-2 focus:ring-forsythia/15"
                  required
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-forsythia px-5 py-3 text-sm font-semibold text-oceanic-noir shadow-[0_0_20px_rgba(255,200,1,0.22)] transition hover:scale-[1.01] active:scale-[0.98]"
              >
                Sign in with Gmail
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
