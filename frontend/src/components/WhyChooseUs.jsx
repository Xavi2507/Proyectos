import React from 'react';
import { Award, Truck, DollarSign } from 'lucide-react';
import { whyChooseUs } from '../data/mock';

const WhyChooseUs = () => {
  const getIcon = (title) => {
    switch (title) {
      case 'Quality':
        return <Award size={48} className="text-yellow-500 mx-auto mb-4" />;
      case 'Domestic & Commercial':
        return <Truck size={48} className="text-yellow-500 mx-auto mb-4" />;
      case 'Best Cost':
        return <DollarSign size={48} className="text-yellow-500 mx-auto mb-4" />;
      default:
        return <Award size={48} className="text-yellow-500 mx-auto mb-4" />;
    }
  };

  return (
    <section className="bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-white mb-4">Why Choose Us</h2>
          <div className="flex items-center justify-center">
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full mx-4"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {whyChooseUs.map((item) => (
            <div
              key={item.id}
              className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {getIcon(item.title)}
              </div>
              
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-yellow-500 transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;