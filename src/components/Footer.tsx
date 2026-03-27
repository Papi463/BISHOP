import { Link } from 'react-router-dom';
import { Zap, Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <Zap className="w-8 h-8 text-[#C084FC] group-hover:text-[#E11D48] transition-colors duration-300" />
              <span className="font-display font-bold text-2xl tracking-tighter uppercase text-white">Bishop</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium, bold, modern, energetic drink brand for the young professionals, nightlife audience, event goers, athletes, and social drinkers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#C084FC] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C084FC] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C084FC] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C084FC] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-display font-semibold text-white uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-gray-400 hover:text-white text-sm transition-colors">All Products</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white text-sm transition-colors">Energy Drinks</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white text-sm transition-colors">Merch</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white text-sm transition-colors">Subscriptions</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-white uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/strategy" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link to="/distributor" className="text-gray-400 hover:text-white text-sm transition-colors">Become a Distributor</Link></li>
              <li><Link to="/strategy" className="text-gray-400 hover:text-white text-sm transition-colors">Events & Lifestyle</Link></li>
              <li><Link to="/strategy" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-white uppercase tracking-wider mb-6">Join the Cult</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive drops, events, and early access.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border border-white/10 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C084FC] transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-[#6D28D9] hover:bg-[#C084FC] text-white px-4 py-3 rounded-md font-medium text-sm transition-colors uppercase tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Bishop Beverages. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
