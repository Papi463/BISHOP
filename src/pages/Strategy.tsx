import { motion } from 'motion/react';
import { FileText, Target, Layout, Zap, Search, Smartphone } from 'lucide-react';

export default function Strategy() {
  return (
    <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tighter mb-6"
          >
            Digital <span className="text-[#6D28D9]">Blueprint</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            The comprehensive strategy for Bishop Beverages.
          </motion.p>
        </div>

        <div className="space-y-16">
          
          {/* Step 1 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#6D28D9]/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#C084FC]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 1: Brand Strategy</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <ul className="space-y-4 text-gray-300">
                <li><strong>Personality:</strong> Bold, premium, unapologetic, energetic, and slightly rebellious.</li>
                <li><strong>Voice:</strong> Confident, modern, aspirational, concise. We don't yell; we command attention.</li>
                <li><strong>Core Value Proposition:</strong> Premium, clean energy that fuels high performance without the crash or artificial junk.</li>
                <li><strong>Unique Selling Points:</strong> Nootropic blend for focus, zero sugar/calories, striking can design, exclusive flavor profiles.</li>
                <li><strong>Emotional Triggers:</strong> FOMO (exclusive drops), ambition (fueling success), belonging (the "Cult" of Bishop).</li>
                <li><strong>Tagline Ideas:</strong> "Defy Gravity", "Own The Night", "Zero Compromise. Pure Energy."</li>
                <li><strong>Mission:</strong> To engineer the cleanest, most effective energy source for the modern pioneer.</li>
              </ul>
            </div>
          </section>

          {/* Step 2 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#E11D48]/20 flex items-center justify-center">
                <Layout className="w-6 h-6 text-[#E11D48]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 2: Website Structure</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <ul className="space-y-4 text-gray-300">
                <li><strong>Home:</strong> The hook. High-impact visuals, social proof, and immediate paths to purchase.</li>
                <li><strong>Products:</strong> The catalog. Detailed breakdowns of flavors, ingredients, and benefits.</li>
                <li><strong>About Bishop:</strong> The story. Building brand affinity and explaining the "why" behind the drink.</li>
                <li><strong>Where to Buy:</strong> Store locator map to drive retail foot traffic.</li>
                <li><strong>Become a Distributor:</strong> B2B lead generation for wholesale expansion.</li>
                <li><strong>Events & Lifestyle:</strong> Showcasing the brand in action (nightlife, sports) to build the "cool factor".</li>
                <li><strong>Blog / Drink Culture:</strong> SEO engine and community building (recipes, interviews).</li>
                <li><strong>Contact:</strong> Customer support and general inquiries.</li>
                <li><strong>Wholesale Portal:</strong> Secure login for existing B2B partners to reorder.</li>
                <li><strong>Newsletter Signup:</strong> Lead capture for direct marketing.</li>
              </ul>
            </div>
          </section>

          {/* Step 3 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#10B981]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 3 & 4: Conversion & Product Strategy</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <h3 className="text-xl font-bold text-white mb-4">Homepage Conversion</h3>
              <p className="text-gray-300 mb-6">
                The homepage uses a "Z-pattern" layout. The massive hero section grabs attention. The marquee provides immediate social proof (trust). The product highlight explains the "what". The lifestyle section explains the "why". Finally, the dual CTA section captures both D2C and B2B leads.
              </p>
              <h3 className="text-xl font-bold text-white mb-4">Product Pages</h3>
              <p className="text-gray-300">
                Product pages must feel like a premium tech product launch. Massive 3D renders of the cans. Clear, icon-based ingredient lists. 
                <strong>Upsell Strategy:</strong> "Subscribe & Save 15%" default option. <strong>Cross-sell:</strong> "Add a Bishop branded shaker or tee for $10."
              </p>
            </div>
          </section>

          {/* Step 5 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#3B82F6]/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#3B82F6]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 5: Funnels & UX</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <ul className="space-y-4 text-gray-300">
                <li><strong>Customer Funnel:</strong> Ad/Social → Landing Page → Product Select → 1-Click Checkout (Apple Pay/Shop Pay).</li>
                <li><strong>Distributor Funnel:</strong> LinkedIn/Trade Show → Distributor Page → Qualification Form → Automated Calendly Link for Sales Team.</li>
                <li><strong>Community Funnel:</strong> Event/QR Code on Can → Newsletter Signup (Offer: 10% off) → Weekly Culture Drops → Brand Loyalty.</li>
              </ul>
            </div>
          </section>

          {/* Step 6 & 7 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
                <Search className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 6 & 7: Visuals & SEO</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <h3 className="text-xl font-bold text-white mb-4">Visual Guidelines</h3>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li><strong>Palette:</strong> Deep Black (#050505), Electric Purple (#C084FC), Energetic Red (#E11D48).</li>
                <li><strong>Typography:</strong> Space Grotesk (Headings - Tech/Modern), Inter (Body - Legibility).</li>
                <li><strong>Photography:</strong> High contrast, moody, neon accents. Product shots should be hyper-realistic 3D renders.</li>
              </ul>
              <h3 className="text-xl font-bold text-white mb-4">SEO Foundation</h3>
              <ul className="space-y-2 text-gray-300">
                <li><strong>Primary Keywords:</strong> Premium energy drink, clean energy drink, nootropic beverage, zero sugar energy.</li>
                <li><strong>Secondary Keywords:</strong> pre-workout drink alternative, nightlife energy drink, healthy energy drinks.</li>
                <li><strong>On-Page:</strong> Fast LCP, semantic HTML, schema markup for products and reviews.</li>
              </ul>
            </div>
          </section>

          {/* Step 10 & 11 */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#EC4899]/20 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-[#EC4899]" />
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider">Step 10 & 11: Tech Stack & Mobile</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <h3 className="text-xl font-bold text-white mb-4">Tech Stack</h3>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li><strong>Frontend:</strong> React (Vite) or Next.js for SSR/SEO.</li>
                <li><strong>Styling:</strong> Tailwind CSS + Framer Motion for high-performance animations.</li>
                <li><strong>Backend/Commerce:</strong> Shopify Plus (Headless via Storefront API) for robust e-commerce and subscriptions.</li>
                <li><strong>CMS:</strong> Sanity.io for managing blog and event content.</li>
                <li><strong>Analytics:</strong> PostHog or Google Analytics 4.</li>
              </ul>
              <h3 className="text-xl font-bold text-white mb-4">Mobile Experience</h3>
              <p className="text-gray-300">
                90% of traffic will be mobile. The site must feature a sticky bottom "Add to Cart" bar on product pages. Navigation must be a full-screen overlay. Images must be aggressively optimized (WebP/AVIF).
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
