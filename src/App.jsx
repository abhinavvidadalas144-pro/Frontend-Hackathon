import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Pricing from './components/Pricing/Pricing';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-oceanic-noir text-arctic-powder font-sans selection:bg-forsythia/30 selection:text-white antialiased overflow-x-hidden">
      {/* Premium Glassmorphic Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section & 3D Neural Orb */}
        <Hero />

        {/* Bento-Accordion Features Grid */}
        <Features />

        {/* Dynamic Pricing Engine */}
        <Pricing />

        {/* Logo Scroll, Stat Countups & Reviews */}
        <Testimonials />
      </main>

      {/* Semantic Footer */}
      <Footer />
    </div>
  );
}

export default App;
