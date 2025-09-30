import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import Container from '../components/ui/Container';
import PlantCard from '../components/plants/PlantCard';
import FilterBar from '../components/plants/FilterBar';
import { plants } from '../data/plants';
import { Plant } from '../types';
import { motion } from 'framer-motion';

const PlantsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredPlants, setFilteredPlants] = useState<Plant[]>(plants);
  
  const [category, setCategory] = useState<string>(searchParams.get('category') || 'all');
  const [difficulty, setDifficulty] = useState<string>('all');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setCategory(categoryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    let results = plants;

    if (category !== 'all') {
      results = results.filter(plant => plant.category === category);
    }

    if (difficulty !== 'all') {
      results = results.filter(plant => plant.difficulty === difficulty);
    }

    setFilteredPlants(results);
  }, [category, difficulty]);

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    if (newCategory !== 'all') {
      searchParams.set('category', newCategory);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handleDifficultyChange = (newDifficulty: string) => {
    setDifficulty(newDifficulty);
  };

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
    <Layout>
      <Helmet>
        <title>Plants Collection | Botanica</title>
        <meta name="description" content="Browse our curated collection of premium plants for every space and care level." />
      </Helmet>

      <div className="pt-28 pb-20 bg-gradient-radial from-primary-50 to-white">
        <Container>
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl text-earth-800 mb-4">Our Plant Collection</h1>
            <p className="text-earth-600 max-w-2xl mx-auto">
              Discover the perfect botanical companion for your space and lifestyle
            </p>
          </div>

          <FilterBar 
            onCategoryChange={handleCategoryChange}
            onDifficultyChange={handleDifficultyChange}
            selectedCategory={category as any}
            selectedDifficulty={difficulty as any}
          />

          {filteredPlants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-earth-600">No plants found matching your criteria. Try adjusting your filters.</p>
            </div>
          ) : (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {filteredPlants.map((plant) => (
                <motion.div key={plant.id} variants={item}>
                  <PlantCard plant={plant} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </Container>
      </div>
    </Layout>
  );
};

export default PlantsPage;