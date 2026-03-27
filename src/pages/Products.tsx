import { motion } from 'motion/react';
import { ShoppingCart, Check, Star } from 'lucide-react';

export default function Products() {
  const products = [
    {
      id: 1,
      name: 'Neon Rush',
      flavor: 'Electric Berry & Citrus',
      price: '$34.99',
      pack: '12-Pack',
      color: 'from-[#C084FC] to-[#6D28D9]',
      img: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      rating: 4.9,
      reviews: 1240,
    },
    {
      id: 2,
      name: 'Midnight Strike',
      flavor: 'Dark Cherry & Pomegranate',
      price: '$34.99',
      pack: '12-Pack',
      color: 'from-[#E11D48] to-[#9F1239]',
      img: 'https://images.unsplash.com/photo-1556881286-fc6915169721?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      rating: 4.8,
      reviews: 890,
    },
    {
      id: 3,
      name: 'Zero Gravity',
      flavor: 'Crisp Apple & Mint (Zero Sugar)',
      price: '$34.99',
      pack: '12-Pack',
      color: 'from-[#10B981] to-[#047857]',
      img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      rating: 4.9,
      reviews: 2100,
    },
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-6"
          >
            The <span className="text-[#C084FC]">Arsenal</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Choose your weapon. Every can of Bishop is engineered for maximum performance and unparalleled taste.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-colors"
            >
              {/* Product Image Area */}
              <div className={`relative h-80 bg-gradient-to-br ${product.color} p-8 flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                <img
                  src={product.img}
                  alt={product.name}
                  className="relative z-20 w-48 h-64 object-cover rounded-xl shadow-2xl transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500"
                />
                
                {/* Badge */}
                <div className="absolute top-4 right-4 z-30 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider">{product.pack}</span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-3xl uppercase tracking-wider">{product.name}</h3>
                  <span className="text-xl font-bold text-[#C084FC]">{product.price}</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-6 uppercase tracking-wider">{product.flavor}</p>
                
                <div className="flex items-center space-x-2 mb-8">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-sm text-gray-300">
                    <Check className="w-4 h-4 text-[#10B981] mr-3" /> 200mg Natural Caffeine
                  </li>
                  <li className="flex items-center text-sm text-gray-300">
                    <Check className="w-4 h-4 text-[#10B981] mr-3" /> Zero Sugar
                  </li>
                  <li className="flex items-center text-sm text-gray-300">
                    <Check className="w-4 h-4 text-[#10B981] mr-3" /> Nootropic Blend
                  </li>
                </ul>

                <button className="w-full flex items-center justify-center space-x-2 bg-white text-black hover:bg-gray-200 px-6 py-4 rounded-full font-bold uppercase tracking-wider transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upsell / Subscription Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-gradient-to-r from-[#6D28D9] to-[#C084FC] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0">
            <h3 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter mb-4">
              Never Run Empty
            </h3>
            <p className="text-lg text-white/90 max-w-xl">
              Subscribe to the Bishop Cult and get 15% off every order, free shipping, and exclusive access to unreleased flavors.
            </p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-end">
            <button className="bg-black text-white hover:bg-gray-900 px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-colors w-full md:w-auto text-center">
              Subscribe & Save
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
