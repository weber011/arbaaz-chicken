import React from 'react';
import { Motorbike } from 'lucide-react';

const FloatingButton = ({ phoneNumber, whatsappMessage }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end">
      
      {/* Options Menu */}
      <div 
        className={`flex flex-col gap-3 mb-4 transition-all duration-300 origin-bottom right-0 ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'
        }`}
      >
        <a 
          href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="bg-[#25D366] text-white px-5 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 hover:-translate-y-1 transition-transform"
        >
          WhatsApp
        </a>
        <a 
          href={`tel:+${phoneNumber}`}
          className="bg-primary-light border border-white/20 text-white px-5 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 hover:-translate-y-1 transition-transform"
        >
          Call Now
        </a>
      </div>

      {/* Main Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-accent-red hover:bg-red-700 text-white p-4 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)] transform hover:scale-110 transition-all duration-300 flex items-center justify-center relative group"
      >
        <Motorbike size={28} className={isOpen ? 'rotate-12 transition-transform' : 'transition-transform'} />
        
        {/* Tooltip */}
        {!isOpen && (
          <span className="absolute right-full mr-4 bg-primary text-white font-bold uppercase text-xs tracking-wider px-3 py-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            ORDER FRESH 🛵
          </span>
        )}
      </button>

    </div>
  );
};

export default FloatingButton;
