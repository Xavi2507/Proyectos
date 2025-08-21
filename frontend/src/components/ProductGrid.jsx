import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProductCard = ({ product }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 product-card">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.onSale && (
          <Badge className="absolute top-4 left-4 bg-red-600 text-white">
            sale
          </Badge>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-white font-medium text-lg mb-2 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-300">
          {product.name}
        </h3>

        <div className="flex items-center mb-3">
          {product.onSale ? (
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 line-through text-sm">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-yellow-500 font-bold text-lg">
                {formatPrice(product.price)}
              </span>
            </div>
          ) : product.hasOptions ? (
            <span className="text-yellow-500 font-bold text-lg">
              {formatPrice(product.price)} – {formatPrice(product.maxPrice)}
            </span>
          ) : (
            <span className="text-yellow-500 font-bold text-lg">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {product.rating > 0 && (
          <div className="flex items-center mb-4">
            <div className="flex items-center mr-2">
              {renderStars(product.rating)}
            </div>
            <span className="text-gray-400 text-sm">
              Rated {product.rating}.00 out of 5
            </span>
          </div>
        )}

        <Button
          className={`w-full ${
            product.hasOptions
              ? 'bg-gray-700 hover:bg-yellow-600 text-white'
              : 'bg-yellow-600 hover:bg-yellow-700 text-black'
          } transition-all duration-300 font-semibold`}
          onClick={() => console.log(`Add to cart: ${product.name}`)}
        >
          <ShoppingCart size={16} className="mr-2" />
          {product.hasOptions ? 'Select options' : 'Add to cart'}
        </Button>
      </div>
    </div>
  );
};

const ProductGrid = ({ products, title }) => {
  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-white mb-4">{title}</h2>
          <div className="flex items-center justify-center">
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full mx-4"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;