import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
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
    <div className="font-sans antialiased min-h-screen bg-black text-white">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <Navbar lang={lang} setLang={setLang} />
          <main>
            <Hero lang={lang} />
            <About lang={lang} />
            <Skills lang={lang} />
            <Projects lang={lang} />
            <Certificates lang={lang} />
          </main>
          
          <footer className="py-12 bg-black border-t border-white/10 text-center">
            <p className="text-gray-500 text-sm tracking-widest uppercase">
              &copy; {new Date().getFullYear()} PORTFOLIO. ALL RIGHTS RESERVED.
            </p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
