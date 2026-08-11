import React from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, PhoneCall, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cartItems, updateQuantity, removeItem, total, phoneNumber, whatsappMessage }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-primary-light z-[70] transform transition-transform duration-500 ease-in-out border-l border-white/10 flex flex-col shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShoppingBag className="text-accent-gold" />
            YOUR ORDER
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
              <p>Your cart is empty.</p>
              <button onClick={onClose} className="text-accent-gold mt-4 font-semibold uppercase tracking-wider text-sm">
                Continue Browsing
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center bg-primary p-3 rounded-xl border border-white/5">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm uppercase">{item.name}</h4>
                  <p className="text-accent-gold text-sm font-semibold">
                    {item.price > 0 ? `₹${item.price}` : 'TBD'}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center bg-primary-light rounded border border-white/10 p-0.5">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-gray-400 hover:text-white">
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-white text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-gray-400 hover:text-white">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-accent-red ml-auto">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-primary border-t border-white/10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 font-medium uppercase tracking-wider text-sm">Estimated Total</span>
              <span className="text-2xl font-black text-white">₹{total}</span>
            </div>
            
            <p className="text-xs text-gray-500 mb-4 text-center">
              Since this is a local shop, final price and availability will be confirmed upon ordering.
            </p>
            
            <div className="space-y-3">
              <a 
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle size={20} />
                ORDER ON WHATSAPP
              </a>
              
              <a 
                href={`tel:+${phoneNumber}`}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall size={20} />
                CALL NOW
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
