import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add('glass-effect');
        } else {
          header.classList.remove('glass-effect');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen section-bg text-slate-800">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 transition-all duration-500 border-b border-slate-200/50"
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl md:text-3xl font-playfair font-bold tracking-wider text-gradient hover:scale-105 transition-transform duration-300">
              SHAPINGMETALS
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <motion.div
                  key={item.path}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    to={item.path}
                    className={`nav-link text-sm uppercase tracking-wide font-medium transition-all duration-300 hover:text-slate-600 ${
                      location.pathname === item.path ? 'text-slate-700 active' : 'text-slate-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="md:hidden text-slate-700 hover:text-slate-600 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 pb-4 border-t border-slate-200/50"
              >
                <div className="flex flex-col space-y-4 pt-4">
                  {navItems.map((item) => (
                    <motion.div
                      key={item.path}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * navItems.indexOf(item) }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`text-sm uppercase tracking-wide transition-all hover:text-slate-600 ${
                          location.pathname === item.path ? 'text-slate-700' : 'text-slate-600'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="dark-section-bg border-t border-slate-600/30">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl md:text-3xl font-playfair font-bold text-slate-300 mb-6">SHAPINGMETALS</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                Crafting extraordinary metal art and décor that transforms spaces with timeless elegance, 
                sophisticated design, and unparalleled artistic vision.
              </p>
              <div className="flex space-x-4">
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-12 h-12 bg-slate-600/20 hover:bg-slate-600/30 rounded-full flex items-center justify-center transition-colors elegant-transition"
                >
                  <Instagram className="text-slate-400" size={20} />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-12 h-12 bg-slate-600/20 hover:bg-slate-600/30 rounded-full flex items-center justify-center transition-colors elegant-transition"
                >
                  <Linkedin className="text-slate-400" size={20} />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-12 h-12 bg-slate-600/20 hover:bg-slate-600/30 rounded-full flex items-center justify-center transition-colors elegant-transition"
                >
                  <Mail className="text-slate-400" size={20} />
                </motion.a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-playfair font-semibold mb-6 text-slate-300">Quick Links</h4>
              <div className="space-y-3">
                {navItems.map((item) => (
                  <motion.div
                    key={item.path}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      to={item.path}
                      className="block text-slate-400 hover:text-slate-300 transition-colors text-sm elegant-transition"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-playfair font-semibold mb-6 text-slate-300">Atelier Hours</h4>
              <div className="space-y-3 text-slate-400 text-sm">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: By Appointment</p>
              </div>
              <div className="mt-8">
                <p className="text-sm text-slate-500 mb-2">Studio Location</p>
                <p className="text-slate-400">Milan Design District, Italy</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-600/30 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500">
            <p>&copy; 2025 Shapingmetals. All rights reserved. Crafted with precision and passion.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="hover:text-slate-400 transition-colors elegant-transition">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors elegant-transition">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors elegant-transition">Craftsmanship Guarantee</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;