import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Container from '../ui/Container';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const headerClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled 
      ? 'bg-white shadow-md py-3' 
      : 'bg-transparent py-5'
  }`;

  const linkClasses = "font-medium transition-colors duration-200";
  const activeLinkClasses = "text-primary-600 relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5 before:bg-primary-600";
  const inactiveLinkClasses = isScrolled ? "text-earth-800 hover:text-primary-600" : "text-white hover:text-secondary-300";

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Plants', path: '/plants' },
    { name: 'Care Guides', path: '/care-guides' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className={headerClasses}>
      <Container>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className={`font-serif text-2xl font-semibold ${isScrolled ? 'text-primary-600' : 'text-white'}`}>
              Botanica
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`${linkClasses} ${
                  location.pathname === item.path ? activeLinkClasses : inactiveLinkClasses
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              className={`p-2 rounded-full hover:bg-primary-50 transition-colors ${
                isScrolled ? 'text-earth-700' : 'text-white'
              }`}
            >
              <Search size={20} />
            </button>
            <button 
              className={`p-2 rounded-full hover:bg-primary-50 transition-colors ${
                isScrolled ? 'text-earth-700' : 'text-white'
              }`}
            >
              <ShoppingBag size={20} />
            </button>
            <Button
              variant="primary"
              size="sm"
            >
              Subscribe
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={24} className={isScrolled ? "text-earth-800" : "text-white"} />
            ) : (
              <Menu size={24} className={isScrolled ? "text-earth-800" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden bg-white absolute top-full left-0 right-0 shadow-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-4">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`${linkClasses} text-earth-800 hover:text-primary-600 ${
                      location.pathname === item.path ? 'font-semibold text-primary-600' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button className="p-2 rounded-full hover:bg-primary-50 text-earth-700">
                    <Search size={20} />
                  </button>
                  <button className="p-2 rounded-full hover:bg-primary-50 text-earth-700">
                    <ShoppingBag size={20} />
                  </button>
                  <Button
                    variant="primary"
                    size="sm"
                  >
                    Subscribe
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </Container>
    </header>
  );
};

export default Header;