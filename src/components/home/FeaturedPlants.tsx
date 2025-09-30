import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import Card, { CardImage, CardBody, CardTitle, CardSubtitle } from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Plant } from '../../types';

interface FeaturedPlantsProps {
  plants: Plant[];
}

const FeaturedPlants: React.FC<FeaturedPlantsProps> = ({ plants }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-primary-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-earth-800 mb-4">Featured Plants</h2>
          <p className="text-earth-600 max-w-2xl mx-auto">
            Our expertly curated selection of stunning, low-maintenance plants to elevate your space
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {plants.map((plant) => (
            <motion.div key={plant.id} variants={item}>
              <Link to={`/plants/${plant.id}`}>
                <Card hoverable className="h-full flex flex-col">
                  <CardImage 
                    src={plant.image} 
                    alt={plant.name}
                    className="h-64" 
                  />
                  <CardBody className="flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <CardTitle>{plant.name}</CardTitle>
                        <CardSubtitle>{plant.latinName}</CardSubtitle>
                      </div>
                      <Badge 
                        variant={plant.difficulty === 'easy' ? 'success' : plant.difficulty === 'moderate' ? 'warning' : 'error'}
                      >
                        {plant.difficulty}
                      </Badge>
                    </div>
                    
                    <p className="text-earth-600 mb-4 line-clamp-2">
                      {plant.description}
                    </p>
                    
                    <div className="mt-auto flex justify-between items-center">
                      <span className="text-primary-600 font-semibold">{plant.price}</span>
                      <Button variant="link" className="group">
                        View Details 
                        <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="mx-auto"
          >
            View All Plants
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedPlants;