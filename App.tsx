import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Simple intersection observer for fade-in animations on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach((section) => {
      section.classList.add('transition-all', 'duration-1000', 'ease-out');
      // We don't hide the hero initially to avoid FOUC or awkward loading
      if (section.id !== 'hero-section') {
         // Optional: Add scroll reveal logic here if desired, 
         // but keeping it simple for maximum performance.
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-black min-h-screen text-white selection:bg-neon-green selection:text-black">
      <Navbar />
      <Hero />
      <Gallery />
      <Pricing />
      <Footer />
    </main>
  );
};

export default App;