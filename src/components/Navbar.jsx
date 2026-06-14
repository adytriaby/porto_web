import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrolled(currentScrollY > 50);

      // Di paling atas halaman, selalu tampil
      if (currentScrollY < 50) {
        setVisible(true);
      } 
      // Scroll ke bawah → muncul
      else if (currentScrollY > lastScrollY.current) {
        setVisible(true);
      } 
      // Scroll ke atas → hilang
      else {
        setVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'en' ? 'Home' : 'Beranda', href: '#home' },
    { name: lang === 'en' ? 'Project' : 'Proyek', href: '#projects' },
    { name: lang === 'en' ? 'Certificates' : 'Sertifikat', href: '#certificates' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      visible ? 'translate-y-0' : '-translate-y-full'
    } ${
      scrolled 
        ? 'bg-black/90 backdrop-blur-xl border-b border-blue-500/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo - Graffiti Style */}
          <div className="flex-shrink-0 w-1/4">
            <a href="#" className="font-graffiti text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow-blue hover:from-cyan-300 hover:to-blue-400 transition-all duration-500">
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
                  className="text-gray-400 hover:text-blue-400 px-3 py-2 text-sm font-semibold transition-all duration-300 tracking-widest uppercase relative group"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 group-hover:w-full" 
                    style={{ boxShadow: '0 0 8px rgba(0, 136, 255, 0.5)' }}
                  />
                </a>
              ))}
            </div>
          </div>
          
          {/* Right Section (Lang Toggle) */}
          <div className="hidden md:flex items-center justify-end w-1/4">
            <div 
              className="relative flex items-center bg-zinc-900/80 border border-blue-500/20 rounded-full p-1 w-24 h-10 cursor-pointer glow-border-blue-hover transition-all duration-300" 
              onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
            >
              <motion.div 
                layout
                className="absolute w-10 h-8 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #0066cc, #0088ff)',
                  boxShadow: '0 0 12px rgba(0, 136, 255, 0.4)',
                }}
                animate={{
                  x: lang === 'en' ? 46 : 2
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <span className={`relative z-10 w-1/2 text-center text-xs font-bold transition-colors duration-300 ${lang === 'id' ? 'text-white' : 'text-gray-500'}`}>ID</span>
              <span className={`relative z-10 w-1/2 text-center text-xs font-bold transition-colors duration-300 ${lang === 'en' ? 'text-white' : 'text-gray-500'}`}>EN</span>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center justify-end w-3/4 space-x-4">
            <div 
              className="relative flex items-center bg-zinc-900/80 border border-blue-500/20 rounded-full p-1 w-20 h-8 cursor-pointer" 
              onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
            >
              <motion.div 
                layout
                className="absolute w-8 h-6 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #0066cc, #0088ff)',
                  boxShadow: '0 0 10px rgba(0, 136, 255, 0.4)',
                }}
                animate={{
                  x: lang === 'en' ? 38 : 2
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <span className={`relative z-10 w-1/2 text-center text-[10px] font-bold transition-colors ${lang === 'id' ? 'text-white' : 'text-gray-500'}`}>ID</span>
              <span className={`relative z-10 w-1/2 text-center text-[10px] font-bold transition-colors ${lang === 'en' ? 'text-white' : 'text-gray-500'}`}>EN</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-blue-400 hover:text-blue-300 focus:outline-none transition-colors"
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
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-blue-500/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-sm font-semibold text-gray-400 hover:text-blue-400 hover:bg-blue-500/5 rounded-lg tracking-widest uppercase transition-all duration-300"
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
