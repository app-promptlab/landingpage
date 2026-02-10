import React from 'react';
import { ASSETS } from '../constants';
import { ShoppingCart } from 'lucide-react';

const Navbar: React.FC = () => {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-nav h-16 sm:h-20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo Left */}
        <div className="flex-shrink-0">
          <img 
            src={ASSETS.logoNav} 
            alt="PromptLab Logo" 
            className="h-8 sm:h-10 w-auto object-contain hover:opacity-80 transition-opacity cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>

        {/* CTA Right */}
        <div>
          <button 
            onClick={scrollToPricing}
            className="group flex items-center gap-2 bg-neon-green/10 border border-neon-green/50 text-neon-green px-6 py-2 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wide hover:bg-neon-green hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(0,255,136,0.1)] hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]"
          >
            <span>ACESSAR AGORA</span>
            <ShoppingCart size={16} className="group-hover:scale-110 transition-transform hidden sm:block" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;