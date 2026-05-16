import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'en' ? 'Home' : 'Beranda', href: '#home' },
    { name: lang === 'en' ? 'Project' : 'Proyek', href: '#projects' },
    { name: lang === 'en' ? 'Certificates' : 'Sertifikat', href: '#certificates' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 w-1/4">
            <a href="#" className="text-xl font-bold tracking-widest text-white">
              PORTFOLIO.
            </a>
          </div>
          
          {/* Centered Links */}
          <div className="hidden md:flex justify-center w-2/4">
            <div className="flex items-center space-x-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white px-3 py-2 text-sm font-medium transition-colors tracking-widest uppercase relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Right Section (Lang Toggle) */}
          <div className="hidden md:flex items-center justify-end w-1/4">
            <div className="relative flex items-center bg-zinc-900 border border-white/10 rounded-full p-1 w-24 h-10 cursor-pointer" onClick={() => setLang(lang === 'en' ? 'id' : 'en')}>
              <motion.div 
                layout
                className="absolute w-10 h-8 bg-white rounded-full shadow-sm"
                animate={{
                  x: lang === 'en' ? 46 : 2
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <span className={`relative z-10 w-1/2 text-center text-xs font-bold transition-colors ${lang === 'id' ? 'text-black' : 'text-gray-400'}`}>ID</span>
              <span className={`relative z-10 w-1/2 text-center text-xs font-bold transition-colors ${lang === 'en' ? 'text-black' : 'text-gray-400'}`}>EN</span>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center justify-end w-3/4 space-x-4">
            <div className="relative flex items-center bg-zinc-900 border border-white/10 rounded-full p-1 w-20 h-8 cursor-pointer" onClick={() => setLang(lang === 'en' ? 'id' : 'en')}>
              <motion.div 
                layout
                className="absolute w-8 h-6 bg-white rounded-full shadow-sm"
                animate={{
                  x: lang === 'en' ? 38 : 2
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <span className={`relative z-10 w-1/2 text-center text-[10px] font-bold transition-colors ${lang === 'id' ? 'text-black' : 'text-gray-400'}`}>ID</span>
              <span className={`relative z-10 w-1/2 text-center text-[10px] font-bold transition-colors ${lang === 'en' ? 'text-black' : 'text-gray-400'}`}>EN</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg tracking-widest uppercase transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
