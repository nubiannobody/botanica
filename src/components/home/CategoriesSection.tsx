import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 'indoor',
    name: 'Indoor Plants',
    description: 'Beautiful plants to purify and enhance your indoor spaces',
    image: 'https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg',
  },
  {
    id: 'tropical',
    name: 'Tropical Plants',
    description: 'Exotic beauties that bring lush jungle vibes to your home',
    image: 'https://images.pexels.com/photos/2146109/pexels-photo-2146109.jpeg',
  },
  {
    id: 'succulent',
    name: 'Succulents',
    description: 'Water-wise, low-maintenance plants with unique forms',
    image: 'https://images.pexels.com/photos/1470171/pexels-photo-1470171.jpeg',
  },
  {
    id: 'air-purifying',
    name: 'Air Purifiers',
    description: 'NASA-approved plants that cleanse your air naturally',
    image: 'https://images.pexels.com/photos/760728/pexels-photo-760728.jpeg',
  },
];

const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-primary-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-earth-800 mb-4">Explore Plant Categories</h2>
          <p className="text-earth-600 max-w-2xl mx-auto">
            Discover the perfect plants for your space and lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Link 
                to={`/plants?category=${category.id}`} 
                className="group relative block overflow-hidden rounded-lg h-64 shadow-soft"
              >
                {/* Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-earth-900/40 transition-opacity duration-300 group-hover:bg-earth-900/30"></div>
                </div>
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                  <h3 className="font-serif text-2xl text-white mb-1">{category.name}</h3>
                  <p className="text-white/90 mb-3 max-w-xs">{category.description}</p>
                  <span className="w-10 h-0.5 bg-accent-400 transform transition-all duration-300 group-hover:w-16"></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CategoriesSection;