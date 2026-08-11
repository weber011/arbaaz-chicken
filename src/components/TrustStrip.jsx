import React from 'react';
import { BadgeCheck, MoonStar, Truck, MapPin } from 'lucide-react';

const TrustStrip = () => {
  const trusts = [
    {
      icon: <BadgeCheck size={32} className="text-accent-gold" />,
      title: "100% FRESH",
      subtitle: "No Storage"
    },
    {
      icon: <MoonStar size={32} className="text-accent-gold" />,
      title: "100% HALAL",
      subtitle: "Halal Guaranteed"
    },
    {
      icon: <Truck size={32} className="text-accent-red" />,
      title: "FAST DELIVERY",
      subtitle: "In Kanpur"
    },
    {
      icon: <MapPin size={32} className="text-accent-red" />,
      title: "LOCAL & TRUSTED",
      subtitle: "Parade Murga Market"
    }
  ];

  return (
    <section className="relative -mt-16 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trusts.map((trust, index) => (
          <div 
            key={index} 
            className="glass-panel p-6 rounded-xl flex flex-col items-center text-center group hover:bg-primary/90 hover:-translate-y-2 transition-all duration-300 hover:border-accent-red/50 shadow-lg"
          >
            <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
              {trust.icon}
            </div>
            <h3 className="text-white font-bold tracking-wide uppercase text-sm md:text-base mb-1">
              {trust.title}
            </h3>
            <p className="text-gray-400 text-xs md:text-sm font-medium">
              {trust.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustStrip;
