import { motion } from 'motion/react';
import { ArrowRight, Globe, TrendingUp, Users } from 'lucide-react';

export default function Distributor() {
  return (
    <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-6"
          >
            Partner with <span className="text-[#E11D48]">Bishop</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Join the fastest-growing premium energy brand. We're expanding our global footprint and looking for aggressive, forward-thinking distribution partners.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {[
            {
              icon: TrendingUp,
              title: 'High Margins',
              desc: 'Premium positioning allows for aggressive retail pricing and exceptional distributor margins.',
            },
            {
              icon: Globe,
              title: 'Global Demand',
              desc: 'Backed by a massive digital marketing engine driving millions of impressions monthly.',
            },
            {
              icon: Users,
              title: 'Dedicated Support',
              desc: 'Direct access to our sales and marketing teams to help you dominate your territory.',
            },
          ].map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#E11D48]/20 flex items-center justify-center mb-8">
                <benefit.icon className="w-8 h-8 text-[#E11D48]" />
              </div>
              <h3 className="font-display font-bold text-2xl uppercase tracking-wider mb-4">{benefit.title}</h3>
              <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Application Form */}
        <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 p-10 md:p-16 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C084FC]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          
          <h2 className="font-display font-bold text-4xl uppercase tracking-tighter mb-8 relative z-10">
            Apply for Territory
          </h2>
          
          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Company Name</label>
                <input
                  type="text"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                  placeholder="e.g. Apex Distribution"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Contact Name</label>
                <input
                  type="text"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                  placeholder="john@apex.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Phone Number</label>
                <input
                  type="tel"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Desired Territory</label>
              <input
                type="text"
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                placeholder="e.g. Southern California, UK, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Current Beverage Portfolio (Optional)</label>
              <textarea
                rows={4}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E11D48] transition-colors resize-none"
                placeholder="Tell us about the brands you currently distribute..."
              ></textarea>
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center space-x-2 bg-[#E11D48] hover:bg-[#BE123C] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider transition-colors mt-8"
            >
              <span>Submit Application</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
              Our wholesale team typically responds within 48 hours.
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}
