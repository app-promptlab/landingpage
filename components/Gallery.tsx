import React from 'react';
import { SECTION_A_IMAGES, SECTION_B_IMAGES, MARQUEE_IMAGES, TESTIMONIAL_IMAGES, PRICING } from '../constants';
import { Camera, MapPin, ArrowDown } from 'lucide-react';

const Gallery: React.FC = () => {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-deep-black pb-20">
      
      {/* SEÇÃO A: O DESTAQUE */}
      <section className="py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
          <div className="flex items-center justify-center gap-2 text-neon-purple text-xs font-bold uppercase tracking-wider mb-3">
            <Camera size={14} />
            Modo Influencer
          </div>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
            Fotos para ser o <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">DESTAQUE</span> nas redes sociais
          </h2>
        </div>

        {/* Mobile: Horizontal Swipe / Desktop: Grid 3x4 */}
        <div className="w-full overflow-x-auto snap-x snap-mandatory no-scrollbar pl-4 md:pl-0 md:flex md:justify-center">
          <div className="flex md:grid md:grid-cols-4 md:gap-4 gap-3 w-max md:w-full md:max-w-6xl md:px-4">
            {/* Display Desktop Grid (12 items) */}
            {SECTION_A_IMAGES.map((img, idx) => (
              <div key={idx} className="shrink-0 snap-center w-[220px] h-[330px] md:w-auto md:h-[400px] relative rounded-xl overflow-hidden group border border-white/10">
                <img src={img} alt="Destaque" className="w-full h-full object-cover md:group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO B: LIFESTYLE REMOTO */}
      <section className="py-20 border-b border-white/5 bg-card-black/30">
        <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
          <div className="flex items-center justify-center gap-2 text-neon-green text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin size={14} />
            Digital Nomad
          </div>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
            Esteja onde quiser <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">SEM SAIR</span> de casa
          </h2>
        </div>

        {/* Mobile: Horizontal Swipe / Desktop: Grid 2x4 */}
        <div className="w-full overflow-x-auto snap-x snap-mandatory no-scrollbar pl-4 md:pl-0 md:flex md:justify-center">
          <div className="flex md:grid md:grid-cols-4 md:gap-4 gap-3 w-max md:w-full md:max-w-6xl md:px-4">
             {SECTION_B_IMAGES.map((img, idx) => (
              <div key={idx} className="shrink-0 snap-center w-[240px] h-[240px] md:w-auto md:h-[300px] relative rounded-xl overflow-hidden group border border-white/10">
                <img src={img} alt="Viagem" className="w-full h-full object-cover md:group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO C: CARROSSEL INFINITO (MARQUEE) */}
      <section className="py-20 overflow-hidden relative">
        <div className="text-center mb-12">
           <h2 className="font-display font-black text-3xl md:text-5xl text-gray-400 tracking-tight">
            e <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">MUITO MAIS</span>...
          </h2>
        </div>

        {/* Auto Scroll Left */}
        <div className="relative flex overflow-hidden group">
          <div className="flex animate-marquee gap-4 min-w-full">
            {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, idx) => (
              <div key={idx} className="w-40 md:w-56 aspect-[2/3] shrink-0 rounded-lg overflow-hidden relative opacity-70 hover:opacity-100 transition-opacity border border-white/10">
                 <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Exemplo" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-12">
           <a 
            href={PRICING.checkoutLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/5 hover:bg-neon-purple hover:text-white text-white border border-white/20 px-10 py-4 rounded-full font-bold uppercase tracking-wide transition-all flex items-center gap-2 backdrop-blur-sm group"
          >
            EU QUERO OS PROMPTS
            <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* SEÇÃO D: PROVA SOCIAL (REVERSE MARQUEE - REAL IMAGES) */}
      <section className="py-16 bg-[#0a0a0a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
          <h2 className="font-display font-black text-2xl text-white">
            Depoimentos de quem comprou
          </h2>
        </div>

        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee-reverse gap-4 min-w-full">
             {/* Using Real Testimonials Images */}
             {[...TESTIMONIAL_IMAGES, ...TESTIMONIAL_IMAGES].map((img, idx) => (
               <div key={idx} className="shrink-0">
                 <img 
                   src={img} 
                   alt="Depoimento Cliente PromptLab" 
                   className="h-32 md:h-36 w-auto rounded-xl border border-white/10 object-contain bg-card-black" 
                   loading="lazy"
                 />
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;