import React from 'react';
import { Calendar } from 'lucide-react';
import { blogPosts } from '../data/mock';

const BlogCard = ({ post }) => {
  return (
    <article className="bg-gray-900 rounded-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-6">
        <h3 className="text-white font-medium text-xl mb-3 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-300 cursor-pointer">
          {post.title}
        </h3>

        <div className="flex items-center text-gray-400 text-sm mb-3">
          <Calendar size={16} className="mr-2" />
          <span>{post.date}</span>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
};

const BlogSection = () => {
  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-white mb-4">Blog</h2>
          <div className="flex items-center justify-center">
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full mx-4"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent w-32"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;