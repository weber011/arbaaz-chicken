import React from 'react';
import { MapPin, PhoneCall, Motorbike } from 'lucide-react';

const Delivery = ({ phoneNumber }) => {
  return (
    <section id="delivery" className="py-24 bg-primary relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-red/30 bg-accent-red/10 text-accent-red font-bold text-sm uppercase tracking-widest mb-6">
              🛵 Freshness at your doorstep
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight mb-6">
              FAST DELIVERY IN <span className="text-accent-red">KANPUR.</span>
            </h2>
            
            <p className="text-lg text-gray-400 mb-8 max-w-md">
              Fresh chicken delivered with trust & care directly to your home. We ensure hygiene and temperature control during transit.
            </p>
            
            <div className="bg-primary-light border border-accent-gold/20 p-6 rounded-2xl mb-8 flex items-start gap-4">
              <div className="bg-accent-gold/20 p-3 rounded-full text-accent-gold">
                <Motorbike size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white uppercase mb-1">FREE DELIVERY</h4>
                <p className="text-gray-400 text-sm">Within 2 KM Radius of Parade Murga Market.</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="text-accent-red" size={20} />
                <span className="text-gray-300 font-medium">Parade Murga Market</span>
              </div>
              <div className="flex items-center gap-3">
                <PhoneCall className="text-accent-red" size={20} />
                <span className="text-gray-300 font-medium">7275239512</span>
              </div>
            </div>
          </div>
          
          <div className="relative h-[400px] w-full bg-primary-light rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center p-8 group">
             {/* Map Graphic representation */}
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#dc2626 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             
             <div className="relative z-10 text-center">
               <div className="w-24 h-24 mx-auto bg-primary rounded-full border-4 border-accent-red flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.3)] mb-6 transform group-hover:scale-110 transition-transform duration-500">
                 <Motorbike size={40} className="text-white" />
               </div>
               <div className="bg-primary/90 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-xl shadow-2xl">
                 <p className="text-accent-gold font-bold uppercase tracking-wider text-sm mb-1">Service Area</p>
                 <p className="text-white font-bold text-lg">Kanpur Local Area</p>
               </div>
             </div>
             
             {/* Animated ping for location */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent-red/20 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Delivery;
