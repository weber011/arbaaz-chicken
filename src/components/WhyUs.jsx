import React from 'react';
import { ShieldCheck, MoonStar, Clock, Zap } from 'lucide-react';

const WhyUs = () => {
  const reasons = [
    {
      id: 1,
      icon: <Clock size={40} />,
      title: "FRESH EVERY DAY",
      desc: "Fresh products with a focus on uncompromising quality."
    },
    {
      id: 2,
      icon: <MoonStar size={40} />,
      title: "100% HALAL",
      desc: "Strictly halal preparation guaranteed for all our products."
    },
    {
      id: 3,
      icon: <ShieldCheck size={40} />,
      title: "NO STORAGE",
      desc: "Freshness is part of the plan. No frozen or stored meat."
    },
    {
      id: 4,
      icon: <Zap size={40} />,
      title: "FAST LOCAL DELIVERY",
      desc: "Quick delivery within our available service radius."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-primary-light border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            WHY CUSTOMERS <span className="text-accent-gold">TRUST ARBAAZ</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div key={reason.id} className="bg-primary p-8 rounded-2xl border border-white/5 hover:border-accent-gold/40 transition-colors duration-300 group">
              <div className="text-accent-gold mb-6 transform group-hover:-translate-y-2 group-hover:scale-110 transition-all duration-300">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 font-medium">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
