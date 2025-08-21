import React from 'react';
import { brands } from '../data/mock';

const BrandSection = () => {
  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="group cursor-pointer transition-transform duration-300 hover:scale-110"
              onClick={() => console.log(`Navigate to ${brand.link}`)}
            >
              <div className="bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 rounded-lg p-4 h-20 flex items-center justify-center">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-12 object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;