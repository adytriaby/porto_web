import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';

function App() {
  const [lang, setLang] = useState('en');
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Navbar lang={lang} setLang={setLang} />
            <main>
              <Hero lang={lang} />
              <About lang={lang} />
              <Skills lang={lang} />
              <Projects lang={lang} />
              <Certificates lang={lang} />
            </main>

            <footer className="py-16 bg-black border-t border-blue-500/10 text-center relative overflow-hidden">
              {/* Footer background glow */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-blue-600/5 rounded-full blur-[100px]" />
              </div>
              
              <div className="relative z-10">
                <p className="font-graffiti text-blue-500/40 text-lg tracking-wider mb-3 text-glow-blue">
                  PORTFOLIO.
                </p>
                <p className="text-gray-600 text-sm tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                  &copy; {new Date().getFullYear()} ADYTRIA BAYU RAMADANI. {lang === 'en' ? 'ALL RIGHTS RESERVED.' : 'HAK CIPTA DILINDUNGI.'}
                </p>
                
                {/* Decorative line */}
                <div className="mt-6 mx-auto w-20 h-[1px]"
                     style={{ 
                       background: 'linear-gradient(90deg, transparent, rgba(0, 136, 255, 0.3), transparent)',
                     }} 
                />
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
