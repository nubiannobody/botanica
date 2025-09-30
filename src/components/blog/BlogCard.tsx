import React from 'react';
import { Link } from 'react-router-dom';
import Card, { CardImage, CardBody, CardTitle } from '../ui/Card';
import { BlogPost } from '../../types';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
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
            <span>{new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
};

export default BlogCard;