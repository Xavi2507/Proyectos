import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { testimonials } from '../data/mock';

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      (prev + 1) % Math.ceil(testimonials.length / visibleCount)
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      (prev - 1 + Math.ceil(testimonials.length / visibleCount)) % Math.ceil(testimonials.length / visibleCount)
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [visibleCount]);

  const startIndex = currentIndex * visibleCount;
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-white mb-4">Testimonials</h2>
          <div className="flex items-center justify-center">
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full mx-4"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${startIndex}-${index}`}
                className="bg-gray-900 rounded-lg p-6 text-center group hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mx-auto object-cover ring-2 ring-yellow-500 group-hover:ring-4 transition-all duration-300"
                  />
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {testimonial.text}
                </p>

                <h4 className="text-white font-semibold text-lg group-hover:text-yellow-500 transition-colors duration-300">
                  {testimonial.name}
                </h4>
                <p className="text-gray-400 text-sm">
                  {testimonial.position}
                </p>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 text-white hover:bg-yellow-600 hover:text-black z-10"
            onClick={prevSlide}
          >
            <ChevronLeft size={24} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 text-white hover:bg-yellow-600 hover:text-black z-10"
            onClick={nextSlide}
          >
            <ChevronRight size={24} />
          </Button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(testimonials.length / visibleCount) }).map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-yellow-500' : 'bg-gray-600'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;