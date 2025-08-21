import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-black py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-serif mb-4">Stay Updated</h3>
          <p className="text-gray-300 mb-6">Subscribe to our newsletter for exclusive offers and updates</p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold px-6 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="mb-6">
                <h2 className="text-3xl font-serif tracking-wider mb-2">ELITARIO</h2>
                <p className="text-yellow-500 text-sm">Elite Beverages for Connoisseurs</p>
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Refined taste of our exclusive beverages is a real joy for those who value good alcohol from world-class brands.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="hover:bg-yellow-600 hover:text-black transition-colors">
                  <Facebook size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-yellow-600 hover:text-black transition-colors">
                  <Twitter size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-yellow-600 hover:text-black transition-colors">
                  <Instagram size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-yellow-600 hover:text-black transition-colors">
                  <Youtube size={20} />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-yellow-500">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
                <li><a href="/shop" className="text-gray-300 hover:text-white transition-colors">Shop</a></li>
                <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
                <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-yellow-500">Categories</h4>
              <ul className="space-y-3">
                <li><a href="/category/single-malt" className="text-gray-300 hover:text-white transition-colors">Single Malt</a></li>
                <li><a href="/category/blended-whisky" className="text-gray-300 hover:text-white transition-colors">Blended Whisky</a></li>
                <li><a href="/category/scotch-whisky" className="text-gray-300 hover:text-white transition-colors">Scotch Whisky</a></li>
                <li><a href="/category/american-whisky" className="text-gray-300 hover:text-white transition-colors">American Whisky</a></li>
                <li><a href="/category/premium-spirits" className="text-gray-300 hover:text-white transition-colors">Premium Spirits</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-yellow-500">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin size={18} className="text-yellow-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">123 Premium Street, Luxury District, NY 10001</span>
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="text-yellow-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">+1 (800) 023-345-6789</span>
                </li>
                <li className="flex items-center">
                  <Mail size={18} className="text-yellow-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">info@elitario.com</span>
                </li>
              </ul>
              <div className="mt-4 text-sm text-gray-400">
                <p>Mon - Sun: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-black py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Elitario. All rights reserved. Crafted for connoisseurs.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="/shipping" className="text-gray-400 hover:text-white text-sm transition-colors">Shipping Info</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;