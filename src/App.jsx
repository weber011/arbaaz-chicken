import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Offers from './components/Offers';
import Products from './components/Products';
import Delivery from './components/Delivery';
import WhyUs from './components/WhyUs';
import QualityPromise from './components/QualityPromise';
import HowToOrder from './components/HowToOrder';
import Location from './components/Location';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import FloatingButton from './components/FloatingButton';

const PHONE_NUMBER = "917275239512"; // Included country code for WhatsApp link

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Function to handle adding to cart
  const addToCart = (product, quantity) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return newQ > 0 ? { ...item, quantity: newQ } : item;
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const generateWhatsAppMessage = () => {
    let msg = `Hello Arbaaz Chicken, I would like to order:\n\n`;
    cartItems.forEach(item => {
      msg += `- ${item.name} x ${item.quantity} ${item.unit} (₹${item.price * item.quantity})\n`;
    });
    msg += `\nTotal Estimated Price: ₹${cartTotal}\n\nPlease confirm availability and total price.`;
    return encodeURIComponent(msg);
  };

  return (
    <div className="relative min-h-screen bg-primary">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cartItems.length} phoneNumber={PHONE_NUMBER} />
      
      <main>
        <Hero phoneNumber={PHONE_NUMBER} />
        <TrustStrip />
        <Offers onAddToCart={addToCart} />
        <Products onAddToCart={addToCart} />
        <Delivery phoneNumber={PHONE_NUMBER} />
        <WhyUs />
        <QualityPromise />
        <HowToOrder />
        <Location phoneNumber={PHONE_NUMBER} />
      </main>

      <Footer phoneNumber={PHONE_NUMBER} />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        total={cartTotal}
        phoneNumber={PHONE_NUMBER}
        whatsappMessage={generateWhatsAppMessage()}
      />

      <FloatingButton 
        phoneNumber={PHONE_NUMBER}
        whatsappMessage={encodeURIComponent("Hello Arbaaz Chicken, I would like to place an order.")}
      />
    </div>
  );
}

export default App;
