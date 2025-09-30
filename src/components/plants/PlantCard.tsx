import React from 'react';
import { Link } from 'react-router-dom';
import Card, { CardImage, CardBody, CardTitle, CardSubtitle } from '../ui/Card';
import Badge from '../ui/Badge';
import { Plant } from '../../types';
import { Droplets, Sun } from 'lucide-react';

interface PlantCardProps {
  plant: Plant;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const getDifficultyVariant = (difficulty: string): "success" | "warning" | "error" => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'moderate': return 'warning';
      case 'difficult': return 'error';
      default: return 'success';
    }
  };

  const getLightIcon = (light: string) => {
    switch (light) {
      case 'low':
        return <Sun size={16} className="text-earth-500" />;
      case 'medium':
        return <Sun size={16} className="text-warning-500" />;
      case 'bright-indirect':
        return <Sun size={16} className="text-warning-600" />;
      case 'full-sun':
        return <Sun size={16} className="text-warning-600" />;
      default:
        return <Sun size={16} className="text-earth-500" />;
    }
  };

  const getWaterIcon = (water: string) => {
    switch (water) {
      case 'low':
        return <Droplets size={16} className="text-primary-400" />;
      case 'moderate':
        return <Droplets size={16} className="text-primary-500" />;
      case 'frequent':
        return <Droplets size={16} className="text-primary-600" />;
      default:
        return <Droplets size={16} className="text-primary-500" />;
    }
  };

  return (
    <Link to={`/plants/${plant.id}`}>
      <Card hoverable className="h-full flex flex-col">
        <CardImage 
          src={plant.image} 
          alt={plant.name}
          className="h-60" 
        />
        <CardBody className="flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <CardTitle>{plant.name}</CardTitle>
              <CardSubtitle>{plant.latinName}</CardSubtitle>
            </div>
            <Badge variant={getDifficultyVariant(plant.difficulty)}>
              {plant.difficulty}
            </Badge>
          </div>
          
          <p className="text-earth-600 mb-4 line-clamp-2">
            {plant.description}
          </p>
          
          <div className="mt-auto flex justify-between items-center">
            <span className="text-primary-600 font-semibold">{plant.price}</span>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1" title={`Light: ${plant.light}`}>
                {getLightIcon(plant.light)}
              </div>
              <div className="flex items-center space-x-1" title={`Water: ${plant.water}`}>
                {getWaterIcon(plant.water)}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
};

export default PlantCard;