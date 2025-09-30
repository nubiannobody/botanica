import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { motion } from 'framer-motion';

const AboutSection: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.pexels.com/photos/1084188/pexels-photo-1084188.jpeg" 
                alt="Woman caring for plants" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute top-1/2 -right-12 w-64 h-64 bg-primary-100 rounded-full -z-10 hidden lg:block"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-secondary-200 rounded-full -z-10 hidden lg:block"></div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="font-serif text-4xl text-earth-800 mb-6">Our Passion for Plants</h2>
            
            <div className="space-y-4 text-earth-700 mb-8">
              <p>
                At Botanica, we believe that living with plants is not just a design choice but a lifestyle that promotes wellbeing and connection to nature. Our journey began with a simple love for greenery and has blossomed into a mission to bring the finest botanical specimens into your home.
              </p>
              <p>
                Each plant in our collection is carefully selected for its beauty, health, and adaptability to indoor environments. We source directly from specialized growers who share our commitment to sustainable cultivation practices.
              </p>
              <p>
                Beyond providing exceptional plants, we're dedicated to sharing our knowledge. Our detailed care guides ensure that both novice and experienced plant parents can help their green companions thrive.
              </p>
            </div>
            
            <Button variant="secondary" size="lg">
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;