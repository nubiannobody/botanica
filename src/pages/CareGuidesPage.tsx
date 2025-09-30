import React from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import Container from '../components/ui/Container';
import CareCalendar from '../components/care/CareCalendar';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const careTopics = [
  {
    title: 'Watering Basics',
    description: 'Learn the fundamentals of proper plant hydration',
    image: 'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg',
  },
  {
    title: 'Light Requirements',
    description: 'Understand different light needs for optimal growth',
    image: 'https://images.pexels.com/photos/1029844/pexels-photo-1029844.jpeg',
  },
  {
    title: 'Soil & Repotting',
    description: 'Master the art of providing the perfect growing medium',
    image: 'https://images.pexels.com/photos/4505151/pexels-photo-4505151.jpeg',
  },
  {
    title: 'Pest Management',
    description: 'Identify and treat common plant pests naturally',
    image: 'https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg',
  },
  {
    title: 'Pruning Techniques',
    description: 'Shape and encourage healthy growth through proper pruning',
    image: 'https://images.pexels.com/photos/7728056/pexels-photo-7728056.jpeg',
  },
  {
    title: 'Propagation Methods',
    description: 'Multiply your plant collection through various techniques',
    image: 'https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg',
  },
];

const CareGuidesPage: React.FC = () => {
  return (
    <Layout>
      <Helmet>
        <title>Plant Care Guides | Botanica</title>
        <meta name="description" content="Expert plant care guides to help you nurture your plants throughout the seasons." />
      </Helmet>

      <div className="pt-28 pb-20">
        {/* Hero Section */}
        <div className="bg-primary-600 text-white py-16 mb-16">
          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-serif text-4xl md:text-5xl mb-4">Expert Plant Care Guides</h1>
              <p className="text-lg text-primary-100 mb-6">
                Detailed advice to help your plants thrive in every season
              </p>
              <div className="w-16 h-1 bg-accent-400 mx-auto"></div>
            </div>
          </Container>
        </div>

        {/* Care Topics */}
        <Container>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl text-earth-800 mb-4">Essential Care Topics</h2>
            <p className="text-earth-600 max-w-2xl mx-auto">
              Master these fundamental aspects of plant care to ensure your green companions thrive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {careTopics.map((topic, index) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-soft overflow-hidden h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={topic.image} 
                      alt={topic.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent"></div>
                    <h3 className="absolute bottom-4 left-4 right-4 font-serif text-white text-xl">{topic.title}</h3>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-earth-600 mb-4 flex-grow">{topic.description}</p>
                    <Button variant="link" className="self-start">
                      Read Guide
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>

        <CareCalendar />
      </div>
    </Layout>
  );
};

export default CareGuidesPage;