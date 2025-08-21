import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, User, Heart } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black text-gray-300 py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>📞 +1800023345-6789</span>
            <span>7 Days a week from 9:00 am to 7:00 pm</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-white transition-colors">Login</a>
            <a href="#" className="hover:text-white transition-colors">Compare</a>
            <a href="#" className="hover:text-white transition-colors">My account</a>
            <a href="#" className="hover:text-white transition-colors">Wishlist</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-black text-white relative">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-white hover:bg-gray-800"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>

            {/* Logo */}
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">ELITE BEVERAGES FOR CONNOISSEURS</div>
              <div className="text-xs text-gray-400 mb-2">Delicate taste and flavor!</div>
              <h1 className="text-4xl font-serif tracking-wider">ELITARIO</h1>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800">
                <Search size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800 relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
              <span className="text-white">{cartCount}</span>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-black border-t border-gray-800 z-50">
              <nav className="container mx-auto px-4 py-6">
                <ul className="space-y-4">
                  <li><a href="/" className="block text-white hover:text-yellow-500 transition-colors font-medium">Home</a></li>
                  <li><a href="/shop" className="block text-white hover:text-yellow-500 transition-colors font-medium">Shop</a></li>
                  <li><a href="/about" className="block text-white hover:text-yellow-500 transition-colors font-medium">About</a></li>
                  <li><a href="/blog" className="block text-white hover:text-yellow-500 transition-colors font-medium">Blog</a></li>
                  <li><a href="/contact" className="block text-white hover:text-yellow-500 transition-colors font-medium">Contact</a></li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;