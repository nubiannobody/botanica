export interface Plant {
  id: string;
  name: string;
  latinName: string;
  image: string;
  category: PlantCategory;
  difficulty: CareDifficulty;
  light: LightRequirement;
  water: WateringFrequency;
  description: string;
  careInstructions: CareInstructions;
  features: string[];
  isFeatured?: boolean;
  price?: string;
}

export type PlantCategory = 'indoor' | 'outdoor' | 'succulent' | 'tropical' | 'flowering' | 'air-purifying';

export type CareDifficulty = 'easy' | 'moderate' | 'difficult';

export type LightRequirement = 'low' | 'medium' | 'bright-indirect' | 'full-sun';

export type WateringFrequency = 'low' | 'moderate' | 'frequent';

export interface CareInstructions {
  light: string;
  water: string;
  humidity?: string;
  temperature: string;
  soil: string;
  feeding: string;
  pruning?: string;
  repotting?: string;
  propagation?: string;
  commonIssues?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
}