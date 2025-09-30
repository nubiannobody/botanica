import React from 'react';
import Container from '../ui/Container';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: "Botanica transformed my home into a verdant sanctuary. Their detailed care guides helped me keep even the most finicky plants thriving.",
    author: "Emma Thompson",
    location: "New York, NY"
  },
  {
    id: 2,
    text: "As someone who previously killed every plant I touched, Botanica's expert advice and quality specimens have finally helped me develop a green thumb!",
    author: "James Wilson",
    location: "Portland, OR"
  },
  {
    id: 3,
    text: "The quality of plants from Botanica is exceptional. Each arrival is healthy, pest-free, and packaged with incredible care. Worth every penny!",
    author: "Sophia Chen",
    location: "Austin, TX"
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-primary-600 text-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-white mb-4">What Plant Lovers Say</h2>
          <div className="w-16 h-1 bg-accent-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="bg-primary-700 rounded-lg p-6 h-full flex flex-col relative">
                <Quote size={32} className="text-primary-500 mb-4 opacity-30" />
                <p className="text-gray-100 mb-6 flex-grow">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-accent-300">{testimonial.author}</p>
                  <p className="text-gray-300 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TestimonialsSection;