import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Plant } from '../../types';
import { Droplets, Sun, Thermometer, Flower, ArrowLeft, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

// Create a custom SoilIcon since it's not in lucide-react
const SoilIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    stroke={props.color || "currentColor"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M4 14h16M4 14v6h16v-6M4 14v-3a1 1 0 0 1 1-1h3M20 14v-3a1 1 0 0 0-1-1h-3M8 10V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M6 4h12" />
  </svg>
);

interface PlantDetailProps {
  plant: Plant;
  onBack: () => void;
}

const PlantDetail: React.FC<PlantDetailProps> = ({ plant, onBack }) => {
  return (
    <section className="py-20">
      <Container>
        <Button 
          variant="link" 
          onClick={onBack} 
          className="mb-8 inline-flex items-center"
          icon={<ArrowLeft size={16} />}
        >
          Back to Plants
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
              <img 
                src={plant.image} 
                alt={plant.name} 
                className="w-full h-full object-cover" 
              />
            </div>
            
            <div className="absolute top-4 left-4">
              <Badge variant={
                plant.difficulty === 'easy' 
                  ? 'success' 
                  : plant.difficulty === 'moderate' 
                    ? 'warning' 
                    : 'error'
              } className="text-sm py-1 px-3">
                {plant.difficulty} care
              </Badge>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="font-serif text-3xl md:text-4xl text-earth-800 mb-2">{plant.name}</h1>
            <p className="text-earth-500 italic mb-4">{plant.latinName}</p>
            
            <p className="text-earth-700 mb-8 text-lg">{plant.description}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <Sun size={24} className="mx-auto mb-2 text-warning-500" />
                <p className="text-earth-700 font-medium">
                  {plant.light === 'low' 
                    ? 'Low Light' 
                    : plant.light === 'medium' 
                      ? 'Medium Light' 
                      : plant.light === 'bright-indirect' 
                        ? 'Bright Indirect' 
                        : 'Full Sun'}
                </p>
              </div>
              
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <Droplets size={24} className="mx-auto mb-2 text-primary-500" />
                <p className="text-earth-700 font-medium">
                  {plant.water === 'low' 
                    ? 'Low Water' 
                    : plant.water === 'moderate' 
                      ? 'Moderate Water' 
                      : 'Frequent Water'}
                </p>
              </div>
              
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <Thermometer size={24} className="mx-auto mb-2 text-secondary-400" />
                <p className="text-earth-700 font-medium">65-75°F</p>
              </div>
              
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <SoilIcon size={24} className="mx-auto mb-2 text-earth-700" />
                <p className="text-earth-700 font-medium">Well-draining</p>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="font-serif text-xl text-earth-800 mb-3">Features</h3>
              <div className="flex flex-wrap gap-2">
                {plant.features.map((feature, index) => (
                  <Badge key={index} variant="accent" className="capitalize">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-2xl font-serif text-primary-600">{plant.price}</span>
              <Button 
                variant="primary" 
                size="lg"
                icon={<ShoppingCart size={18} />}
              >
                Add to Cart
              </Button>
            </div>

            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="font-serif text-xl flex items-center text-earth-800 mb-4">
                <Flower size={20} className="mr-2 text-secondary-400" />
                Basic Care
              </h3>
              <div className="space-y-4 text-earth-700">
                <p><strong>Light:</strong> {plant.careInstructions.light}</p>
                <p><strong>Water:</strong> {plant.careInstructions.water}</p>
                <p><strong>Temperature:</strong> {plant.careInstructions.temperature}</p>
                <p><strong>Soil:</strong> {plant.careInstructions.soil}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Detailed Care Instructions */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl text-earth-800 mb-8 text-center">Complete Care Guide</h2>
          
          <div className="bg-white shadow-soft rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y divide-gray-100">
              {Object.entries(plant.careInstructions)
                .filter(([key]) => !['light', 'water', 'temperature', 'soil'].includes(key) || key === 'humidity')
                .map(([key, value], index) => (
                  <div key={key} className="p-6">
                    <h3 className="font-semibold text-lg text-earth-800 capitalize mb-3">
                      {key}
                    </h3>
                    {Array.isArray(value) ? (
                      <ul className="list-disc pl-5 space-y-2 text-earth-700">
                        {value.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-earth-700">{value}</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PlantDetail;