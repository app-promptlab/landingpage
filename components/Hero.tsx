import React from 'react';
import { ASSETS, PRICING, MARQUEE_IMAGES } from '../constants';
import { ArrowRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-16 px-4 min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-neon-purple/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
      
      {/* Main Logo */}
      <div className="mb-8 animate-float">
        <img 
          src={ASSETS.logoHero} 
          alt="PromptLab - Ai Studio" 
          className="w-64 sm:w-80 mx-auto object-contain drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]"
        />
      </div>

      {/* Headline */}
      <h1 className="font-display font-black text-3xl md:text-5xl leading-tight mb-4 max-w-4xl mx-auto tracking-tight">
        Aumente seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500 text-glow">STATUS SOCIAL</span> com fotos profissionais
      </h1>
      
      <p className="font-sans text-gray-300 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
        Feitas em segundos e <span className="text-white font-bold border-b border-neon-green">sem depender de fotógrafos</span>.
      </p>

      {/* NEW: Infinite Marquee in Hero (Mixed Images) */}
      <div className="w-full relative overflow-hidden h-32 md:h-40 mb-10 mask-gradient" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
        <div className="absolute top-0 left-0 flex animate-marquee gap-4 min-w-full">
           {/* Duplicating images to ensure infinite loop */}
           {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, idx) => (
             <div key={idx} className="h-32 md:h-40 aspect-[3/4] rounded-lg overflow-hidden flex-shrink-0 opacity-80 border border-white/10">
               <img src={img} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
             </div>
           ))}
        </div>
      </div>

      {/* CTA Button */}
      <button 
        onClick={scrollToPricing}
        className="relative group bg-neon-green text-black font-display font-black text-lg px-8 py-4 rounded-lg transform transition-all duration-200 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,255,136,0.6)] animate-pulse-fast flex items-center gap-3 w-full sm:w-auto justify-center mb-4"
      >
        DESBLOQUEAR PROMPTS
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="flex items-center gap-2 text-xs text-gray-500 font-mono mb-20">
        <Zap size={12} className="text-neon-green" />
        <span>Acesso imediato • 100% Seguro</span>
      </div>

      {/* NEW: "How It Works" Block */}
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        <h2 className="font-display font-black text-2xl md:text-4xl text-white mb-3 text-center uppercase tracking-tight">
          É SÓ <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">COPIAR E COLAR</span> COM SEU ROSTO!
        </h2>
        <p className="text-gray-300 font-medium text-center mb-1 text-lg">
          Receba <strong className="text-white">+300 prompts premium</strong> em um só lugar.
        </p>
        <p className="text-gray-500 text-sm text-center mb-8">
          Disponível para computador e celular.
        </p>
        
        <div className="w-full max-w-2xl rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-neon-purple/20">
          <img 
            src={ASSETS.howItWorks} 
            alt="Como Usar o PromptLab" 
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;