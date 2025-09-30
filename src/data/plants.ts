import { Plant } from '../types';

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    latinName: 'Monstera deliciosa',
    image: 'https://images.pexels.com/photos/3097770/pexels-photo-3097770.jpeg',
    category: 'tropical',
    difficulty: 'easy',
    light: 'bright-indirect',
    water: 'moderate',
    description: 'The Swiss Cheese Plant, known for its distinctive leaf holes and fenestrations, is a stunning tropical plant that adds character to any space. Its large, glossy leaves create a dramatic statement in your home.',
    careInstructions: {
      light: 'Thrives in bright, indirect light but can tolerate medium light. Avoid direct sunlight as it can burn the leaves.',
      water: 'Allow the top 1-2 inches of soil to dry out between waterings. Water less frequently in winter.',
      humidity: 'Enjoys higher humidity but adapts to normal household conditions. Mist occasionally or use a humidifier.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts.',
      soil: 'Well-draining, rich potting mix with some perlite or orchid bark for aeration.',
      feeding: 'Feed monthly during growing season (spring through fall) with a balanced liquid fertilizer diluted to half strength.',
      pruning: 'Remove yellowing or dead leaves at the base. Can be pruned to control size and shape.',
      repotting: 'Repot every 2-3 years or when roots begin to grow through drainage holes.',
      propagation: 'Easily propagated through stem cuttings with a node, either in water or soil.',
      commonIssues: ['Yellow leaves (overwatering)', 'Brown leaf edges (low humidity)', 'Lack of fenestrations (insufficient light)']
    },
    features: ['Air purifying', 'Fast growing', 'Statement plant'],
    isFeatured: true,
    price: '$45.99'
  },
  {
    id: '2',
    name: 'Fiddle Leaf Fig',
    latinName: 'Ficus lyrata',
    image: 'https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg',
    category: 'tropical',
    difficulty: 'moderate',
    light: 'bright-indirect',
    water: 'moderate',
    description: 'The Fiddle Leaf Fig is an interior design favorite with its large, violin-shaped leaves and elegant structure. This architectural beauty makes a bold statement in any room.',
    careInstructions: {
      light: 'Thrives in bright, indirect light. Can tolerate some direct morning sunlight. Rotate periodically for even growth.',
      water: 'Water when the top 1-2 inches of soil are dry. Ensure proper drainage and avoid standing water.',
      humidity: 'Prefers higher humidity. Consider using a humidifier or pebble tray with water.',
      temperature: 'Maintains best growth between 60-75°F (15-24°C). Sensitive to drafts and sudden temperature changes.',
      soil: 'Well-draining potting mix with some perlite or orchid bark for aeration.',
      feeding: 'Feed monthly during growing season (spring through summer) with a balanced liquid fertilizer diluted to half strength.',
      pruning: 'Prune in spring to maintain shape and encourage branching. Clean cuts with sharp shears.',
      repotting: 'Repot every 2 years in a slightly larger container with fresh soil.',
      propagation: 'Can be propagated through stem cuttings, though success rate is variable.',
      commonIssues: ['Brown spots (inconsistent watering)', 'Leaf drop (stress from relocation or environmental changes)', 'Leaf edema (overwatering)']
    },
    features: ['Interior design favorite', 'Architectural foliage', 'Air purifying'],
    isFeatured: true,
    price: '$69.99'
  },
  {
    id: '3',
    name: 'Snake Plant',
    latinName: 'Sansevieria trifasciata',
    image: 'https://images.pexels.com/photos/2123483/pexels-photo-2123483.jpeg',
    category: 'air-purifying',
    difficulty: 'easy',
    light: 'low',
    water: 'low',
    description: 'The Snake Plant is virtually indestructible and perfect for beginners. Its striking upright leaves with yellow or white edges bring architectural interest to any space while purifying the air.',
    careInstructions: {
      light: 'Adaptable to various light conditions from low light to bright indirect light. Can tolerate some direct sun.',
      water: 'Allow soil to dry completely between waterings. Water less in winter. Very drought tolerant.',
      temperature: 'Comfortable in normal household temperatures between 60-85°F (15-29°C).',
      soil: 'Well-draining cactus or succulent mix. Can tolerate poor soil conditions.',
      feeding: 'Feed sparingly every 3-4 months during growing season with balanced fertilizer at half strength.',
      repotting: 'Rarely needs repotting. Repot only when root-bound, every 3-5 years.',
      propagation: 'Easily propagated through division or leaf cuttings.',
      commonIssues: ['Root rot (overwatering)', 'Brown tips (fluoride in water)', 'Pests are rare but may include mealybugs']
    },
    features: ['Air purifying', 'Low maintenance', 'Drought tolerant', 'Tolerates low light'],
    price: '$29.99'
  },
  {
    id: '4',
    name: 'Peace Lily',
    latinName: 'Spathiphyllum wallisii',
    image: 'https://images.pexels.com/photos/1903965/pexels-photo-1903965.jpeg',
    category: 'flowering',
    difficulty: 'easy',
    light: 'low',
    water: 'moderate',
    description: 'The Peace Lily is an elegant flowering houseplant with glossy green leaves and distinctive white spathes. Known for its air purifying qualities and ability to indicate when it needs water by drooping slightly.',
    careInstructions: {
      light: 'Thrives in medium to low light. Too much direct sun will scorch leaves.',
      water: 'Keep soil consistently moist but not soggy. Plant will droop when thirsty, but try not to let it get to this point regularly.',
      humidity: 'Prefers higher humidity. Regular misting or a humidifier is beneficial.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts.',
      soil: 'Rich, loose potting soil that retains some moisture while allowing drainage.',
      feeding: 'Feed every 6 weeks during spring and summer with a balanced fertilizer at half strength.',
      pruning: 'Remove spent flowers and yellowing leaves at the base.',
      repotting: 'Repot every 1-2 years or when roots become crowded.',
      propagation: 'Propagate by division during repotting.',
      commonIssues: ['Brown leaf tips (low humidity or fluoride in water)', 'Yellowing leaves (overwatering)', 'Lack of flowers (insufficient light)']
    },
    features: ['Air purifying', 'Flowering', 'Low light tolerant', 'Humidity indicator'],
    price: '$34.99'
  },
  {
    id: '5',
    name: 'Pilea Peperomioides',
    latinName: 'Pilea peperomioides',
    image: 'https://images.pexels.com/photos/4751969/pexels-photo-4751969.jpeg',
    category: 'indoor',
    difficulty: 'easy',
    light: 'bright-indirect',
    water: 'moderate',
    description: 'The Chinese Money Plant is known for its quirky, coin-shaped leaves on long stems. This playful plant is easy to care for and regularly produces offsets that can be shared with friends.',
    careInstructions: {
      light: 'Bright, indirect light. Direct sunlight can burn leaves, while insufficient light leads to leggy growth.',
      water: 'Allow top inch of soil to dry out between waterings. Sensitive to overwatering.',
      humidity: 'Adapts to normal household humidity levels.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C).',
      soil: 'Well-draining potting mix. Add perlite for extra drainage if needed.',
      feeding: 'Feed monthly during growing season with a diluted balanced fertilizer.',
      pruning: 'Generally doesn\'t require pruning except to remove damaged leaves.',
      repotting: 'Repot annually in spring as it grows quickly.',
      propagation: 'Easily propagated through the "pups" that grow from the base of the plant.',
      commonIssues: ['Curling leaves (too much direct sun)', 'Pale leaves (insufficient light)', 'Yellow leaves (overwatering)']
    },
    features: ['Fast growing', 'Easily propagated', 'Pet friendly', 'Unique foliage'],
    isFeatured: true,
    price: '$24.99'
  },
  {
    id: '6',
    name: 'ZZ Plant',
    latinName: 'Zamioculcas zamiifolia',
    image: 'https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg',
    category: 'air-purifying',
    difficulty: 'easy',
    light: 'low',
    water: 'low',
    description: 'The ZZ Plant is renowned for its resilience and glossy, dark green leaves. Almost impossible to kill, it thrives on neglect and can survive in low light conditions, making it perfect for offices and homes.',
    careInstructions: {
      light: 'Tolerates low light to bright indirect light. Avoid direct sunlight.',
      water: 'Allow to dry out completely between waterings. Can go weeks without water.',
      temperature: 'Comfortable in temperatures between 65-85°F (18-29°C).',
      soil: 'Well-draining potting mix. Cactus mix works well.',
      feeding: 'Feed very sparingly, 2-3 times per year with diluted balanced fertilizer.',
      repotting: 'Rarely needs repotting. Repot every 2-3 years or when pot-bound.',
      propagation: 'Can be propagated through leaf cuttings or division, though slow to establish.',
      commonIssues: ['Yellowing leaves (overwatering)', 'Brown, dry leaf tips (extremely low humidity)', 'Rarely affected by pests']
    },
    features: ['Extreme drought tolerance', 'Low maintenance', 'Air purifying', 'Low light tolerant'],
    price: '$39.99'
  }
];

export const getFeaturedPlants = (): Plant[] => {
  return plants.filter(plant => plant.isFeatured);
};

export const getPlantById = (id: string): Plant | undefined => {
  return plants.find(plant => plant.id === id);
};

export const getPlantsByCategory = (category: string): Plant[] => {
  return plants.filter(plant => plant.category === category);
};

export const getPlantsByDifficulty = (difficulty: string): Plant[] => {
  return plants.filter(plant => plant.difficulty === difficulty);
};