import { motion } from 'framer-motion';

const Hero = ({ lang }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-10 bg-black relative overflow-hidden noise-overlay brick-overlay">
      
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/3 rounded-full blur-[150px]" />
      </div>

      {/* Spray paint splatter dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { top: '12%', left: '8%', size: '6px', opacity: 0.15 },
          { top: '25%', right: '12%', size: '8px', opacity: 0.1 },
          { bottom: '30%', left: '15%', size: '4px', opacity: 0.2 },
          { top: '60%', right: '8%', size: '5px', opacity: 0.12 },
          { top: '18%', left: '45%', size: '3px', opacity: 0.18 },
          { bottom: '15%', right: '35%', size: '7px', opacity: 0.08 },
          { top: '75%', left: '25%', size: '4px', opacity: 0.15 },
          { top: '40%', right: '20%', size: '6px', opacity: 0.1 },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-400"
            style={{
              ...dot,
              width: dot.size,
              height: dot.size,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="inline-block px-6 py-2 rounded-full border border-blue-500/30 text-blue-400/80 text-xs font-semibold tracking-[0.3em] mb-10 uppercase glow-border-blue"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {lang === 'en' ? '// Who am I?' : '// Siapa Saya?'}
          </motion.div>
          
          {/* Main graffiti heading - SATU BARIS */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-graffiti leading-[0.9] uppercase relative"
          >
            {/* FULLSTACK dalam 1 baris */}
            <span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-400 block text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] whitespace-nowrap"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(0, 136, 255, 0.3))',
              }}
            >
              {lang === 'en' ? 'FULLSTACK' : 'FULLSTACK'}
            </span>
            <span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-blue-600 block mt-2 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-spray tracking-wider"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(0, 200, 255, 0.4))',
              }}
            >
              {lang === 'en' ? 'DEVELOPER.' : 'PENGEMBANG WEB.'}
            </span>
          </motion.h1>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="mt-10 mx-auto w-40 h-[2px] origin-center"
            style={{
              background: 'linear-gradient(90deg, transparent, #0088ff, #00ccff, #0088ff, transparent)',
              boxShadow: '0 0 15px rgba(0, 136, 255, 0.4)',
            }}
          />

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 1.5 }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-3"
            >
              <span className="text-blue-500/50 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                {lang === 'en' ? 'Scroll Down' : 'Gulir Ke Bawah'}
              </span>
              <div className="w-[1px] h-10" style={{ background: 'linear-gradient(to bottom, #0088ff, transparent)' }} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
