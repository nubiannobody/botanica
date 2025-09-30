import React from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import HeroSection from '../components/home/HeroSection';
import FeaturedPlants from '../components/home/FeaturedPlants';
import CategoriesSection from '../components/home/CategoriesSection';
import AboutSection from '../components/home/AboutSection';
import BlogPreview from '../components/home/BlogPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import NewsletterForm from '../components/ui/NewsletterForm';
import Container from '../components/ui/Container';
import { getFeaturedPlants } from '../data/plants';
import { getBlogPosts } from '../data/blogPosts';

const HomePage: React.FC = () => {
  const featuredPlants = getFeaturedPlants();
  const blogPosts = getBlogPosts();

  return (
    <Layout>
      <Helmet>
        <title>Botanica | Luxury Plants & Expert Care</title>
        <meta name="description" content="Discover premium plants and expert care advice at Botanica - your luxury plant destination." />
      </Helmet>

      <HeroSection />
      <FeaturedPlants plants={featuredPlants} />
      <CategoriesSection />
      <AboutSection />
      <TestimonialsSection />
      <BlogPreview posts={blogPosts} />
      
      <section className="py-20 bg-primary-50">
        <Container>
          <NewsletterForm />
        </Container>
      </section>
    </Layout>
  );
};

export default HomePage;