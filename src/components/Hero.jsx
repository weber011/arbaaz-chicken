import React from 'react';
import { ArrowRight, ShieldCheck, PhoneCall } from 'lucide-react';

const Hero = ({ phoneNumber }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="home">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent z-10" />
        {/* Placeholder for realistic food image since it's missing from directory. Using Unsplash fresh chicken placeholder */}
        <img 
          src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=2070&auto=format&fit=crop" 
          alt="Fresh Chicken" 
          className="w-full h-full object-cover object-right-top"
        />
        {/* Subtle red/gold lighting effect */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-red/20 rounded-full blur-[100px] z-10" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent-gold/20 rounded-full blur-[80px] z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-12 md:pt-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 glass-panel mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-accent-gold uppercase">100% Fresh • No Storage</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 uppercase">
              FRESH CHICKEN. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-red to-red-500">
                TRUST YOU CAN TASTE.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-medium max-w-lg">
              Fresh • Halal • Hygienic • Delivered with Care
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href={`tel:+${phoneNumber}`} className="btn-primary text-center flex items-center justify-center gap-2 py-4">
                <PhoneCall size={20} />
                ORDER NOW
              </a>
              <a href="#offers" className="btn-outline text-center flex items-center justify-center gap-2 py-4">
                VIEW TODAY'S OFFERS
                <ArrowRight size={20} />
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
              <ShieldCheck className="text-accent-gold" size={24} />
              <span>Call <a href={`tel:+${phoneNumber}`} className="text-white hover:text-accent-gold transition-colors">7275239512</a> for quick delivery</span>
            </div>
          </div>
          
          {/* Right side is empty to let the background image shine through, as per design */}
          <div className="hidden md:block"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
