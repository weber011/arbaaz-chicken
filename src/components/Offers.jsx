import React from 'react';

const Offers = ({ onAddToCart }) => {
  const offers = [
    {
      id: 'offer-1',
      name: 'GARDAN',
      oldPrice: 100,
      price: 80,
      minQty: 3,
      unit: 'KG',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken.jpg'
    },
    {
      id: 'offer-2',
      name: 'PANJA',
      oldPrice: 60,
      price: 40,
      minQty: 3,
      unit: 'KG',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_feet.jpg'
    },
    {
      id: 'offer-3',
      name: 'PATHRI KALEJI',
      oldPrice: 180,
      price: 140,
      minQty: 2,
      unit: 'KG',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_liver.jpg'
    }
  ];

  return (
    <section id="offers" className="py-24 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-red/5 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/10 text-accent-gold font-bold text-sm uppercase tracking-widest mb-4">
            <span className="text-xl">🔥</span> August Special Offers
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Fresh cuts. <span className="text-accent-red">Better prices.</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-medium">
            Limited-time offers on our freshest selections. Minimum quantity applies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div key={offer.id} className="glass-panel rounded-2xl overflow-hidden group border border-white/5 hover:border-accent-gold/50 transition-colors duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={offer.image} 
                  alt={offer.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
                
                {/* Min Qty Badge */}
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-md border border-white/10 text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wider">
                  Min Qty: {offer.minQty} {offer.unit}
                </div>
              </div>
              
              <div className="p-8 relative">
                {/* Price Tag Overlay */}
                <div className="absolute -top-12 right-6 bg-accent-red text-white p-4 rounded-xl shadow-2xl border border-red-400/20 transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  <p className="text-sm line-through text-white/70 font-semibold mb-1">₹{offer.oldPrice}/kg</p>
                  <p className="text-3xl font-black tracking-tighter text-accent-gold">₹{offer.price}</p>
                </div>

                <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-wider">{offer.name}</h3>
                
                <button 
                  onClick={() => onAddToCart(offer, offer.minQty)}
                  className="w-full btn-outline border-white/20 text-white hover:bg-accent-gold hover:border-accent-gold hover:text-primary py-4 uppercase tracking-widest text-sm flex justify-center items-center gap-2 group-hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]"
                >
                  ORDER NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
