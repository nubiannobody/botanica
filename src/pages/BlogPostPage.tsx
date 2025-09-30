import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import Container from '../components/ui/Container';
//import Button from '../ui/Button'
import { getBlogPostById } from '../data/blogPosts';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = id ? getBlogPostById(id) : undefined;

  if (!post) {
    return (
      <Layout>
        <div className="pt-28 pb-20 text-center">
          <h1 className="font-serif text-3xl text-earth-800 mb-4">Article Not Found</h1>
          <p className="text-earth-600 mb-6">
            The article you're looking for doesn't exist or has been removed.
          </p>
          <button 
            onClick={() => navigate('/blog')}
            className="text-primary-600 font-medium underline"
          >
            Back to Blog
          </button>
        </div>
      </Layout>
    );
  }

  // Format the date
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Layout>
      <Helmet>
        <title>{`${post.title} | Botanica Blog`}</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="pt-28 pb-20">
        <Container>
          <Button 
            variant="link" 
            onClick={() => navigate('/blog')} 
            className="mb-8"
            icon={<ArrowLeft size={16} />}
          >
            Back to Articles
          </Button>

          <article>
            {/* Article Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <div className="text-center mb-8">
                <div className="text-sm text-secondary-600 uppercase tracking-wider mb-3">
                  {post.category}
                </div>
                <h1 className="font-serif text-4xl md:text-5xl text-earth-800 mb-4 max-w-4xl mx-auto">
                  {post.title}
                </h1>
                <div className="flex items-center justify-center text-earth-600 space-x-4 mb-6">
                  <span>By {post.author}</span>
                  <span>•</span>
                  <span>{formattedDate}</span>
                </div>
                <div className="w-16 h-0.5 bg-accent-400 mx-auto"></div>
              </div>

              <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-md">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-auto object-cover" 
                />
              </div>
            </motion.div>

            {/* Article Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <div className="prose prose-lg prose-earth mx-auto">
                {/* We're using a simple approach here; in a real app, you'd want to use a proper markdown parser */}
                {post.content.split('\n').filter(line => line.trim()).map((paragraph, index) => {
                  // Check if paragraph starts with ## for h2
                  if (paragraph.trim().startsWith('##')) {
                    return (
                      <h2 key={index} className="font-serif text-2xl text-earth-800 mt-8 mb-4">
                        {paragraph.trim().replace('##', '').trim()}
                      </h2>
                    );
                  }
                  // Check if paragraph starts with a number followed by a dot for ordered lists
                  else if (/^\d+\.\s/.test(paragraph.trim())) {
                    return (
                      <div key={index} className="ml-6 mt-4 mb-4">
                        <p className="text-earth-700">{paragraph}</p>
                      </div>
                    );
                  }
                  // Check if paragraph starts with ** for bold text
                  else if (paragraph.trim().startsWith('**') && paragraph.trim().endsWith('**')) {
                    const content = paragraph.trim().slice(2, -2);
                    return (
                      <p key={index} className="font-semibold text-earth-800 mt-6 mb-2">
                        {content}
                      </p>
                    );
                  }
                  // Regular paragraph
                  else {
                    return (
                      <p key={index} className="text-earth-700 mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    );
                  }
                })}
              </div>
            </motion.div>
          </article>
        </Container>
      </div>
    </Layout>
  );
};

export default BlogPostPage;