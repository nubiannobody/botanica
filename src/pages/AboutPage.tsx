import React from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import Container from '../components/ui/Container';
import NewsletterForm from '../components/ui/NewsletterForm';
import { motion } from 'framer-motion';
import { Award, Heart, Leaf, Shield } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      title: 'Quality Without Compromise',
      description: 'We source only the healthiest specimens from sustainable growers, ensuring your plants arrive in prime condition.',
      icon: <Award size={32} className="text-accent-400" />
    },
    {
      title: 'Passion for Plants',
      description: 'Our team comprises dedicated plant enthusiasts with decades of combined experience and horticultural expertise.',
      icon: <Heart size={32} className="text-secondary-400" />
    },
    {
      title: 'Environmental Responsibility',
      description: 'We prioritize sustainable practices, from biodegradable packaging to partnering with conservation initiatives.',
      icon: <Leaf size={32} className="text-primary-500" />
    },
    {
      title: 'Customer Care',
      description: 'We\'re committed to supporting your plant journey with expert advice and responsive assistance whenever you need it.',
      icon: <Shield size={32} className="text-earth-600" />
    }
  ];

  return (
    <Layout>
      <Helmet>
        <title>About Botanica | Our Story</title>
        <meta name="description" content="Learn about Botanica's journey, our passion for plants, and our commitment to quality and sustainability." />
      </Helmet>

      <div className="pt-28 pb-20">
        {/* Hero Section */}
        <div className="bg-primary-600 py-20 mb-20">
          <Container>
            <div className="max-w-3xl mx-auto text-center text-white">
              <h1 className="font-serif text-4xl md:text-5xl mb-6">Our Story</h1>
              <p className="text-primary-100 text-lg leading-relaxed mb-8">
                Botanica was born from a deep love of plants and a desire to share their transformative beauty with the world. What began as a small passion project has blossomed into a sanctuary for plant enthusiasts.
              </p>
              <div className="w-16 h-1 bg-accent-400 mx-auto"></div>
            </div>
          </Container>
        </div>

        {/* Story Section */}
        <Container className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.pexels.com/photos/1458282/pexels-photo-1458282.jpeg" 
                alt="Founder caring for plants" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl text-earth-800 mb-6">From Windowsill to Wonderland</h2>
              <div className="space-y-4 text-earth-700">
                <p>
                  Botanica began in 2020 when our founder, Elena's collection of rare plants outgrew her apartment. What started as a personal passion for discovering and nurturing unusual specimens evolved into a mission to make extraordinary plants accessible to everyone.
                </p>
                <p>
                  Frustrated by the limited selection of healthy plants available and the lack of proper care information, Elena set out to create the plant shop she wished existed: one that combined exceptional quality, ethically sourced plants with education and ongoing support.
                </p>
                <p>
                  Today, our team of horticulturists, designers, and plant enthusiasts work together to curate a collection that balances beauty, diversity, and resilience. Each plant we offer has been grown, tested, and loved by our team.
                </p>
                <p>
                  We believe that bringing plants into your home is more than decoration—it's an invitation to slow down, observe, nurture, and connect with the natural world in our increasingly digital lives.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Values Section */}
        <div className="bg-primary-50 py-20 mb-24">
          <Container>
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl text-earth-800 mb-4">Our Values</h2>
              <p className="text-earth-600 max-w-2xl mx-auto">
                The principles that guide everything we do at Botanica
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-white rounded-lg p-6 shadow-soft h-full flex">
                    <div className="mr-4">{value.icon}</div>
                    <div>
                      <h3 className="font-serif text-xl text-earth-800 mb-2">{value.title}</h3>
                      <p className="text-earth-600">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </div>

        {/* Team Section - Simplified for MVP */}
        <Container className="mb-24">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl text-earth-800 mb-4">Meet Our Team</h2>
            <p className="text-earth-600 max-w-2xl mx-auto">
              The passionate plant people behind Botanica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Elena Rivera', title: 'Founder & Plant Expert', image: 'https://images.pexels.com/photos/5393594/pexels-photo-5393594.jpeg' },
              { name: 'Marcus Chen', title: 'Horticulturist', image: 'https://images.pexels.com/photos/4195342/pexels-photo-4195342.jpeg' },
              { name: 'Sophia Williams', title: 'Customer Experience', image: 'https://images.pexels.com/photos/3760856/pexels-photo-3760856.jpeg' }
            ].map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-center">
                  <div className="mb-4 relative inline-block">
                    <div className="w-48 h-48 rounded-full overflow-hidden mx-auto border-4 border-accent-300">
                      <img 
                        src={person.image} 
                        alt={person.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl text-earth-800 mb-1">{person.name}</h3>
                  <p className="text-earth-600">{person.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>

        {/* Newsletter Section */}
        <Container>
          <NewsletterForm 
            title="Join the Botanica Family" 
            description="Subscribe to receive plant care tips, exclusive offers, and early access to new arrivals."
          />
        </Container>
      </div>
    </Layout>
  );
};

export default AboutPage;