import React from 'react';
import { PRICING } from '../constants';
import { Check, Unlock, ChevronDown, ShieldCheck, LogIn } from 'lucide-react';

const Pricing: React.FC = () => {
  const faqs = [
    {
      q: "Como vou receber o acesso?",
      a: "O acesso é enviado imediatamente para seu e-mail, com os dados de login e senha de nossa plataforma. Verifique a sua caixa de SPAM."
    },
    {
      q: "É uma plataforma?",
      a: "Sim, eu decidi organizar tudo em uma única plataforma para você só escolher a imagem que quer replicar, é só copiar e colar."
    },
    {
      q: "Vai ter mais prompts?",
      a: "Vai sim! Você paga um único valor e recebe prompts novos toda semana."
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 relative overflow-hidden bg-black">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[500px] bg-neon-green/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        
        {/* OFFER HEADER */}
        <div className="text-center mb-8">
          <h2 className="font-display font-black text-2xl md:text-4xl text-white mb-2">
            Acesso a biblioteca de prompts pelo <span className="text-neon-purple">valor promocional</span>
          </h2>
          <p className="text-gray-400">Garanta seu acesso vitalício agora.</p>
        </div>

        {/* PRICING CARD */}
        <div className="bg-card-black border border-white/20 rounded-3xl p-1 overflow-hidden shadow-[0_0_50px_rgba(0,255,136,0.15)] mb-16">
          <div className="p-6 md:p-10">
            <div className="flex flex-col items-center mb-8">
              <span className="text-gray-500 line-through text-xl font-medium mb-1">{PRICING.original}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-neon-green font-black text-7xl tracking-tighter">47</span>
                <span className="text-neon-green font-bold text-3xl">,00</span>
              </div>
              <span className="text-white/80 text-sm mt-3 bg-white/10 px-4 py-1.5 rounded-full font-medium">Pagamento Único • Acesso Imediato</span>
            </div>

            {/* Benefit List */}
            <div className="space-y-4 mb-8">
               <div className="flex items-center gap-3">
                 <div className="bg-neon-green/20 p-1.5 rounded-full"><Check size={16} className="text-neon-green" /></div>
                 <span className="text-gray-200">Você paga uma única vez e continua recebendo prompts novos</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-neon-green/20 p-1.5 rounded-full"><Check size={16} className="text-neon-green" /></div>
                 <span className="text-gray-200">Serve para <strong className="text-white">ChatGPT, Gemini</strong> ou qualquer gerador</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-neon-green/20 p-1.5 rounded-full"><Check size={16} className="text-neon-green" /></div>
                 <span className="text-gray-200">Receba direto no seu e-mail, login e senha imediatamente</span>
               </div>
            </div>

            {/* MAIN CTA - DIRECT CHECKOUT */}
            <a 
              href={PRICING.checkoutLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full group"
            >
              <button className="w-full bg-gradient-to-r from-neon-green to-[#00cc6a] hover:from-[#00cc6a] hover:to-neon-green text-black font-display font-black text-xl md:text-2xl py-5 rounded-xl transition-all duration-300 transform group-hover:scale-[1.02] shadow-lg flex items-center justify-center gap-3 animate-pulse-fast cursor-pointer">
                EU QUERO OS PROMPTS
                <Unlock size={24} className="group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </a>
            
            <div className="mt-4 text-center text-xs text-gray-500 flex justify-center items-center gap-2">
              <ShieldCheck size={14} />
              Garantia incondicional de 7 dias
            </div>
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="max-w-xl mx-auto mb-16">
          <h3 className="font-display font-bold text-xl text-white mb-6 text-center">Perguntas Frequentes</h3>
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <details key={idx} className="group bg-card-black border border-white/10 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors">
                  <span className="font-bold text-gray-200 text-sm md:text-base">{item.q}</span>
                  <ChevronDown className="text-neon-purple group-open:rotate-180 transition-transform duration-300" size={20} />
                </summary>
                <div className="p-4 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5 mt-2">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* DOWNSELL / FREE TIER SECTION */}
        <div className="mt-12 pt-12 border-t border-white/10 text-center">
          <h3 className="font-display font-bold text-2xl text-white mb-3">
            Quer dar uma espiadinha antes de entrar?
          </h3>
          <p className="text-gray-400 font-sans text-sm md:text-base mb-8 max-w-lg mx-auto leading-relaxed">
            Crie sua conta gratuita e teste a potência da PromptLab com zero compromisso. O conteúdo é limitado, mas a qualidade é a mesma.
          </p>
          
          <a
            href="https://promptlab.forjabot.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white transition-all duration-300 font-bold text-sm tracking-wide group"
          >
            CRIAR CONTA GRÁTIS
            <LogIn size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Pricing;