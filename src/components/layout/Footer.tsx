import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-earth-800 text-white py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h2 className="font-serif text-2xl font-semibold text-accent-400">Botanica</h2>
            </Link>
            <p className="text-gray-300 mb-4">
              Cultivating beauty and tranquility through exceptional plants and expert care guidance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-secondary-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary-300 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="font-sans text-accent-400 text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Plants', 'Care Guides', 'Blog', 'About'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant Categories */}
          <div className="col-span-1">
            <h3 className="font-sans text-accent-400 text-lg font-semibold mb-4">Plant Categories</h3>
            <ul className="space-y-2">
              {['Indoor', 'Outdoor', 'Tropical', 'Succulents', 'Flowering', 'Air Purifying'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/plants?category=${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="col-span-1">
            <h3 className="font-sans text-accent-400 text-lg font-semibold mb-4">Contact Us</h3>
            <address className="text-gray-300 not-italic mb-4">
              <p className="mb-1">123 Green Avenue</p>
              <p className="mb-1">Botanica Heights, CA 90210</p>
              <p className="mb-3">United States</p>
              <p className="mb-1">Email: hello@botanica.com</p>
              <p>Phone: (555) 123-4567</p>
            </address>
            <div className="mt-4">
              <h4 className="font-sans text-accent-400 text-sm font-semibold mb-2">Hours</h4>
              <p className="text-gray-300">Mon-Fri: 9am - 6pm</p>
              <p className="text-gray-300">Sat-Sun: 10am - 4pm</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Botanica. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Shipping & Returns</a></li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;