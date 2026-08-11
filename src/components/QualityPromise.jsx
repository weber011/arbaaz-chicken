import React from 'react';

const QualityPromise = () => {
  return (
    <section className="relative py-32 bg-primary overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1598515065406-382a9db8ce42?q=80&w=2070&auto=format&fit=crop" 
          alt="Fresh Preparation" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-none mb-6">
            YOUR TRUST. <br/>
            <span className="text-accent-gold">OUR RESPONSIBILITY.</span>
          </h2>
          <p className="text-xl text-gray-300 font-medium mb-12">
            We believe fresh food begins with quality, cleanliness and responsibility.
          </p>

          <div className="space-y-8">
            <div className="flex gap-6 group">
              <div className="text-accent-red font-black text-3xl group-hover:scale-110 transition-transform">01</div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">— Fresh Selection</h3>
                <p className="text-gray-400">We carefully source the best quality poultry every single morning to guarantee freshness.</p>
              </div>
            </div>
            
            <div className="flex gap-6 group">
              <div className="text-accent-red font-black text-3xl group-hover:scale-110 transition-transform">02</div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">— Hygienic Preparation</h3>
                <p className="text-gray-400">Strictly following halal practices and maintaining a deeply clean environment for preparation.</p>
              </div>
            </div>
            
            <div className="flex gap-6 group">
              <div className="text-accent-red font-black text-3xl group-hover:scale-110 transition-transform">03</div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">— Careful Delivery</h3>
                <p className="text-gray-400">Packaged securely and delivered fast to preserve temperature and taste.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityPromise;
