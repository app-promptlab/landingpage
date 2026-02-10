import React from 'react';
import { ASSETS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="mb-6 opacity-50 hover:opacity-100 transition-opacity">
          <img 
            src={ASSETS.favicon} 
            alt="PromptLab Icon" 
            className="w-12 h-12 object-contain grayscale hover:grayscale-0 transition-all"
          />
        </div>

        <div className="text-[10px] text-gray-800">
          &copy; {new Date().getFullYear()} PromptLab AI Studio. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;