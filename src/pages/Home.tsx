import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Zap, Award, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-[#050505] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#6D28D9]/20 rounded-full blur-[120px] opacity-50 mix-blend-screen"></div>
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#E11D48]/20 rounded-full blur-[100px] opacity-40 mix-blend-screen"></div>
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#C084FC]/20 rounded-full blur-[100px] opacity-30 mix-blend-screen"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm"
          >
            <Zap className="w-4 h-4 text-[#C084FC]" />
            <span className="text-sm font-medium tracking-wider uppercase text-gray-300">The New Standard in Energy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="font-display font-bold text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-tighter uppercase mb-8"
          >
            Defy <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#6D28D9] to-[#E11D48]">
              Gravity
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed"
          >
            Premium ingredients. Bold flavors. Unapologetic energy. Bishop is crafted for those who push boundaries and own the night.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/products"
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-wider bg-[#6D28D9] rounded-full overflow-hidden transition-all hover:scale-105"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#C084FC] to-[#6D28D9] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center">
                Shop Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/distributor"
              className="inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-wider bg-transparent border border-white/20 rounded-full hover:bg-white/5 transition-colors"
            >
              Find Near You
            </Link>
          </motion.div>
        </div>

        {/* Floating Product Image (Abstract representation) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4, type: "spring" }}
          className="absolute bottom-0 right-0 md:right-10 lg:right-20 w-64 h-96 md:w-80 md:h-[500px] z-20 pointer-events-none hidden md:block"
        >
          <img
            src="https://images.unsplash.com/photo-1622543925917-763c34d1a86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Bishop Energy Drink"
            className="w-full h-full object-cover rounded-t-full shadow-2xl shadow-[#6D28D9]/50 filter brightness-110 contrast-125"
            style={{ maskImage: 'linear-gradient(to top, transparent 0%, black 20%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%)' }}
          />
        </motion.div>
      </section>

      {/* Social Proof Marquee */}
      <section className="py-10 border-y border-white/10 bg-white/5 overflow-hidden">
        <div className="flex space-x-12 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex space-x-12 items-center">
              <span className="text-xl font-display font-bold uppercase tracking-widest text-gray-400">"The best pre-game energy" - GQ</span>
              <Star className="w-6 h-6 text-[#C084FC]" />
              <span className="text-xl font-display font-bold uppercase tracking-widest text-gray-400">"Unmatched flavor profile" - Forbes</span>
              <Star className="w-6 h-6 text-[#C084FC]" />
              <span className="text-xl font-display font-bold uppercase tracking-widest text-gray-400">"Fuel for the modern athlete" - Men's Health</span>
              <Star className="w-6 h-6 text-[#C084FC]" />
            </div>
          ))}
        </div>
      </section>

      {/* Product Highlight */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-6">
                Zero <span className="text-[#E11D48]">Compromise</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                We stripped away the artificial junk and packed Bishop with clean, sustained energy. No crash, no jitters, just pure focus.
              </p>
              
              <ul className="space-y-6 mb-10">
                {[
                  { title: '200mg Natural Caffeine', desc: 'Sourced from green tea and yerba mate.' },
                  { title: 'Zero Sugar, Zero Calories', desc: 'Sweetened naturally with stevia and monk fruit.' },
                  { title: 'Nootropic Blend', desc: 'L-Theanine and Alpha-GPC for laser focus.' },
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold uppercase tracking-wider">{feature.title}</h4>
                      <p className="text-gray-400">{feature.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                to="/products"
                className="inline-flex items-center font-bold text-[#C084FC] hover:text-white uppercase tracking-wider transition-colors"
              >
                Explore Ingredients <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#6D28D9]/20 to-[#E11D48]/20 z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1556881286-fc6915169721?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Bishop Cans"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="py-32 bg-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-6">
              Own The <span className="text-[#C084FC]">Night</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From underground clubs to high-stakes boardrooms, Bishop is the catalyst for those who refuse to slow down.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Nightlife' },
              { img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Performance' },
              { img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Culture' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10"></div>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-black/90 to-transparent">
                  <h3 className="font-display font-bold text-3xl uppercase tracking-wider">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: ShieldCheck, title: 'FDA Approved', desc: 'Rigorous testing' },
              { icon: Award, title: 'Award Winning', desc: 'Best New Beverage 2025' },
              { icon: Zap, title: 'Clean Energy', desc: 'No synthetic caffeine' },
              { icon: Star, title: '5-Star Rated', desc: '10,000+ reviews' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-[#C084FC]" />
                </div>
                <h4 className="font-bold uppercase tracking-wider mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-[#6D28D9]/10 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-8">
            Ready to <br /> Experience Bishop?
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join the movement. Available online and at select premium retailers nationwide.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 font-bold text-white uppercase tracking-wider bg-[#E11D48] hover:bg-[#BE123C] rounded-full transition-colors text-lg"
            >
              Order Now
            </Link>
            <Link
              to="/distributor"
              className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 font-bold text-white uppercase tracking-wider bg-white/10 hover:bg-white/20 rounded-full transition-colors text-lg"
            >
              Become a Distributor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
