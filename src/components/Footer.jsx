import React from 'react';

const Footer = ({ phoneNumber }) => {
  return (
    <footer className="bg-[#050505] pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <h2 className="text-2xl font-bold tracking-wider text-white mb-4">
              ARBAAZ <span className="text-accent-red">CHICKEN</span>
            </h2>
            <p className="text-accent-gold font-bold tracking-widest text-sm mb-6 uppercase">
              FRESH • HALAL • TRUSTED
            </p>
            <p className="text-gray-400 text-sm max-w-sm">
              Providing Kanpur with the freshest, most hygienic halal chicken. Delivered with trust and care right to your doorstep.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Products', 'Offers', 'Delivery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-accent-gold transition-colors text-sm uppercase tracking-wider">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm flex items-start gap-3">
                <span className="text-accent-red font-bold">L:</span>
                Parade Murga Market, Kanpur,<br/>Uttar Pradesh – 208001
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-3">
                <span className="text-accent-red font-bold">P:</span>
                <a href={`tel:+${phoneNumber}`} className="hover:text-accent-gold transition-colors">
                  7275239512
                </a>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 Arbaaz Chicken. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-gray-500 text-xs">Designed with ❤️ in Kanpur</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
