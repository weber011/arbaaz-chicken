import React from 'react';
import { MousePointerClick, MessageCircle, Home } from 'lucide-react';

const HowToOrder = () => {
  const steps = [
    {
      icon: <MousePointerClick size={48} className="text-accent-gold mb-6" />,
      title: "01. CHOOSE",
      desc: "Select your fresh chicken products from our menu."
    },
    {
      icon: <MessageCircle size={48} className="text-accent-red mb-6" />,
      title: "02. ORDER",
      desc: "Order seamlessly through WhatsApp or give us a call."
    },
    {
      icon: <Home size={48} className="text-white mb-6" />,
      title: "03. DELIVERED",
      desc: "Get your order delivered fresh directly to your doorstep."
    }
  ];

  return (
    <section className="py-24 bg-primary text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-16">
          HOW TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-yellow-600">ORDER</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/4 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center">
              <div className="bg-primary-light p-6 rounded-full border border-white/10 mb-6 shadow-2xl">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-4">{step.title}</h3>
              <p className="text-gray-400 font-medium max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-20">
          <a href="#products" className="inline-block btn-primary text-lg px-8 py-4 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
            ORDER FRESH CHICKEN NOW →
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowToOrder;
