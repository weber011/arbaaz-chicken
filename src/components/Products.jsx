import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

const Products = ({ onAddToCart }) => {
  const products = [
    { id: 'p1', name: 'Fresh Chicken', desc: 'Whole fresh chicken cleaned and prepared to your liking.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken.jpg', unit: 'KG' },
    { id: 'p2', name: 'Chicken Curry Cut', desc: 'Perfectly sized pieces ideal for Indian curries.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken_meat.jpg', unit: 'KG' },
    { id: 'p3', name: 'Chicken Breast', desc: 'Lean, boneless, and skinless chicken breasts.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken_breast.jpg', unit: 'KG' },
    { id: 'p4', name: 'Chicken Leg', desc: 'Juicy and tender chicken legs, bone-in.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken_legs.jpg', unit: 'KG' },
    { id: 'p5', name: 'Chicken Wings', desc: 'Fresh wings ready for marination and frying.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raw_chicken_wings.jpg', unit: 'KG' },
    { id: 'p6', name: 'Chicken Liver / Kaleji', desc: 'Rich and nutritious fresh chicken liver.', price: null, image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_liver.jpg', unit: 'KG' },
  ];

  return (
    <section id="products" className="py-24 bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
              OUR FRESH <span className="text-accent-red">SELECTION</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl font-medium">
              Premium quality chicken, freshly prepared in Kanpur. Hygienic, Halal, and ready to cook.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, onAddToCart }) => {
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    // If price is null, we set it to 0 internally for cart, but display differently
    onAddToCart({ ...product, price: product.price || 0 }, qty);
    setQty(1);
  };

  return (
    <div className="bg-primary rounded-2xl overflow-hidden border border-white/5 hover:border-accent-red/30 transition-all duration-300 group">
      <div className="h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white uppercase">{product.name}</h3>
          <span className="text-accent-gold font-black bg-accent-gold/10 px-2 py-1 rounded text-sm">
            {product.price ? `₹${product.price}/${product.unit}` : 'Price on Request'}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-6 line-clamp-2 h-10">{product.desc}</p>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-primary-light rounded-lg border border-white/10 p-1">
            <button 
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center text-white font-bold">{qty}</span>
            <button 
              onClick={() => setQty(qty + 1)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <button 
            onClick={handleAdd}
            className="flex-1 btn-primary py-3 px-4 flex justify-center items-center gap-2 text-sm"
          >
            <ShoppingCart size={16} />
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;
