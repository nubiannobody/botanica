import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import Card, { CardImage, CardBody, CardTitle } from '../ui/Card';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import { BlogPost } from '../../types';

interface BlogPreviewProps {
  posts: BlogPost[];
}

const BlogPreview: React.FC<BlogPreviewProps> = ({ posts }) => {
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
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-earth-800 mb-4">Plant Care Journal</h2>
          <p className="text-earth-600 max-w-2xl mx-auto">
            Expert advice, seasonal tips, and inspiration for plant enthusiasts
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {posts.map((post) => (
            <motion.div key={post.id} variants={item}>
              <Link to={`/blog/${post.id}`}>
                <Card hoverable className="h-full flex flex-col">
                  <CardImage 
                    src={post.image} 
                    alt={post.title}
                    className="h-48" 
                  />
                  <CardBody className="flex flex-col flex-grow">
                    <div className="text-xs text-secondary-600 uppercase tracking-wider mb-2">{post.category}</div>
                    <CardTitle className="mb-3">{post.title}</CardTitle>
                    
                    <p className="text-earth-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="mt-auto flex items-center text-sm text-earth-500">
                      <span>{post.author}</span>
                      <span className="mx-2">•</span>
                      <span>{post.date}</span>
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
            Read More Articles
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default BlogPreview;