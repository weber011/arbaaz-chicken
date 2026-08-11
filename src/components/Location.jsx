import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

const Location = ({ phoneNumber }) => {
  return (
    <section id="contact" className="py-24 bg-primary-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-8">
              VISIT OUR <span className="text-accent-gold">STORE</span>
            </h2>
            
            <div className="bg-primary p-8 rounded-2xl border border-white/5 mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">ARBAAZ CHICKEN</h3>
              
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-accent-red flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-white font-medium text-lg">Parade Murga Market</p>
                  <p className="text-gray-400">Kanpur, Uttar Pradesh – 208001</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <Phone className="text-accent-red" size={24} />
                <p className="text-white font-medium text-lg">7275239512</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-white uppercase">HAVE A QUESTION?</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`tel:+${phoneNumber}`} 
                  className="btn-outline flex-1 flex justify-center items-center gap-2 py-4"
                >
                  <Phone size={20} />
                  CALL 7275239512
                </a>
                <a 
                  href={`https://wa.me/${phoneNumber}?text=Hello Arbaaz Chicken!`}
                  target="_blank"
                  rel="noreferrer" 
                  className="bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-4 px-6 rounded-lg flex-1 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={20} />
                  ORDER ON WHATSAPP
                </a>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            {/* Visual Location Card since exact coordinates are not known */}
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop" 
                alt="Store Location Concept" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-20 h-20 bg-primary/90 backdrop-blur-md rounded-full border-2 border-accent-gold flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(251,191,36,0.3)]">
                  <MapPin className="text-accent-gold" size={32} />
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">Kanpur Location</h3>
                <p className="text-gray-300 font-medium">Parade Murga Market</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Location;
