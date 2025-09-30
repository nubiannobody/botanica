import React from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import Container from '../components/ui/Container';
import BlogCard from '../components/blog/BlogCard';
import { getBlogPosts } from '../data/blogPosts';
import { motion } from 'framer-motion';

const BlogPage: React.FC = () => {
  const blogPosts = getBlogPosts();

  return (
    <Layout>
      <Helmet>
        <title>Plant Care Journal | Botanica</title>
        <meta name="description" content="Expert advice, tips, and inspiration for plant enthusiasts." />
      </Helmet>

      <div className="pt-28 pb-20">
        <Container>
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl text-earth-800 mb-4">Plant Care Journal</h1>
            <p className="text-earth-600 max-w-2xl mx-auto">
              Expert advice, seasonal tips, and inspiration for plant enthusiasts
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </div>
    </Layout>
  );
};

export default BlogPage;