import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import BrandSection from "./components/BrandSection";
import ProductGrid from "./components/ProductGrid";
import BlogSection from "./components/BlogSection";
import WhyChooseUs from "./components/WhyChooseUs";
import TestimonialsCarousel from "./components/TestimonialsCarousel";
import Footer from "./components/Footer";
import { products } from "./data/mock";

const HomePage = () => {
  const recentProducts = products.slice(0, 8);
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSlider />
      <BrandSection />
      
      {/* Promotional Banners */}
      <section className="bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-lg group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1613126954862-04379c95d9af"
                alt="Premium Collection"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-2xl font-serif mb-2">Premium Collection</h3>
                  <p className="text-sm">Discover our finest spirits</p>
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1674916084024-50cdd3f6b864"
                alt="Limited Edition"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-2xl font-serif mb-2">Limited Edition</h3>
                  <p className="text-sm">Exclusive rare finds</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductGrid products={recentProducts} title="Recent Products" />
      <BlogSection />
      <ProductGrid products={featuredProducts} title="Featured Products" />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;