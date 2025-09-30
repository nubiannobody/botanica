import React, { useState } from 'react';
import Button from '../ui/Button';

type FilterCategory = 'all' | 'indoor' | 'outdoor' | 'tropical' | 'succulent' | 'flowering' | 'air-purifying';
type FilterDifficulty = 'all' | 'easy' | 'moderate' | 'difficult';

interface FilterBarProps {
  onCategoryChange: (category: FilterCategory) => void;
  onDifficultyChange: (difficulty: FilterDifficulty) => void;
  selectedCategory: FilterCategory;
  selectedDifficulty: FilterDifficulty;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  onCategoryChange, 
  onDifficultyChange,
  selectedCategory,
  selectedDifficulty
}) => {
  const categories: { value: FilterCategory; label: string }[] = [
    { value: 'all', label: 'All Plants' },
    { value: 'indoor', label: 'Indoor' },
    { value: 'outdoor', label: 'Outdoor' },
    { value: 'tropical', label: 'Tropical' },
    { value: 'succulent', label: 'Succulents' },
    { value: 'flowering', label: 'Flowering' },
    { value: 'air-purifying', label: 'Air Purifying' }
  ];

  const difficulties: { value: FilterDifficulty; label: string }[] = [
    { value: 'all', label: 'All Levels' },
    { value: 'easy', label: 'Easy Care' },
    { value: 'moderate', label: 'Moderate Care' },
    { value: 'difficult', label: 'Expert Care' }
  ];

  return (
    <div className="bg-primary-50 rounded-lg p-6 mb-8">
      <div className="flex flex-col space-y-6">
        <div>
          <h3 className="font-serif text-lg text-earth-800 mb-3">Plant Type</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? 'primary' : 'outline'}
                size="sm"
                onClick={() => onCategoryChange(category.value)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="font-serif text-lg text-earth-800 mb-3">Care Level</h3>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <Button
                key={difficulty.value}
                variant={selectedDifficulty === difficulty.value ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => onDifficultyChange(difficulty.value)}
              >
                {difficulty.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;