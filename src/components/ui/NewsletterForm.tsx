import React, { useState } from 'react';
import Button from './Button';
import { Send } from 'lucide-react';

interface NewsletterFormProps {
  className?: string;
  title?: string;
  description?: string;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ 
  className = '',
  title = 'Join Our Plant Community',
  description = 'Subscribe to our newsletter for seasonal care tips, exclusive offers, and plant inspiration.'
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    // In a real application, this would send the email to a backend service
    console.log('Submitting email:', email);
    
    // Simulate successful submission
    setSubmitted(true);
    setEmail('');
    setError('');
  };

  return (
    <div className={`bg-primary-50 p-8 rounded-lg ${className}`}>
      <div className="text-center mb-6">
        <h3 className="text-2xl font-serif font-medium text-earth-800 mb-2">{title}</h3>
        <p className="text-earth-600 leading-relaxed max-w-md mx-auto">{description}</p>
      </div>
      
      {submitted ? (
        <div className="text-center py-4">
          <div className="mb-4 text-success-600 font-medium">
            Thank you for subscribing!
          </div>
          <p className="text-earth-600">
            You'll receive our next newsletter in your inbox.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-grow">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
              {error && <p className="mt-1 text-sm text-error-600">{error}</p>}
            </div>
            <Button 
              type="submit" 
              variant="primary"
              icon={<Send size={18} />}
            >
              Subscribe
            </Button>
          </div>
          <p className="text-xs text-earth-500 mt-3 text-center sm:text-left">
            We respect your privacy and will never share your information.
          </p>
        </form>
      )}
    </div>
  );
};

export default NewsletterForm;