import React, { useState, useEffect } from 'react';
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

type NavItem = {
  id: string;
  label: string;
  path: string;
};

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'programs', label: 'Programs', path: '/programs' },
    { id: 'startups', label: 'Startups Incubated', path: '/startups' },
    { id: 'mentors', label: 'Mentors', path: '/mentors' },
    { id: 'ecell', label: 'E-Cell', path: '/ecell' },
    { id: 'blog', label: 'Blog', path: '/blog' },
    { id: 'contact', label: 'Contact', path: '/contact' }
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo(0, 0);
  };

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/apply');
    window.scrollTo(0, 0);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">
          <NavLink 
            to="/" 
            className="flex items-center space-x-2"
            onClick={handleLogoClick}
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="https://i.ibb.co/LX4NTC7G/Screenshot-2025-01-13-at-6-48-18-PM-150x150-1.png" 
                alt="RCOEM TBI Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-gray-900">RCOEM TBI</h1>
              <p className="text-[10px] text-gray-500">Technology Business Incubator</p>
            </div>
          </NavLink>

          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-xs font-medium h-8 px-3 py-1 transition-all duration-200 ${
                  location.pathname === item.path 
                    ? 'bg-primary/10 text-primary' 
                    : 'hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <NavLink
              to="/apply"
              onClick={handleApplyClick}
              className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-xs font-medium h-8 px-3 py-1 bg-primary hover:bg-primary/90 text-white border-0 shadow hover:shadow-md transition-all duration-200"
            >
              Apply Now
            </NavLink>
          </div>

          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="lg:hidden border-t bg-white/95 backdrop-blur-sm"
              initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-2 pt-2 pb-4 space-y-1">
                <ul>
                  {navItems.map((item) => (
                    <li key={item.id} className="list-none">
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 block ${
                            isActive
                              ? 'text-primary bg-primary/10'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <NavLink
                  to="/apply"
                  onClick={handleApplyClick}
                  className="block w-full text-center px-4 py-2 mt-2 rounded-md text-sm font-medium bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Apply Now
                </NavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}