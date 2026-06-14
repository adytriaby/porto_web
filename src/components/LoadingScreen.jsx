import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const intervalTime = 25;
    const step = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 100,
        backgroundColor: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Spray paint splatter decorations */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '15%', left: '10%', width: 128, height: 128, background: 'rgba(59,130,246,0.05)', borderRadius: '50%', filter: 'blur(48px)' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '15%', width: 192, height: 192, background: 'rgba(6,182,212,0.05)', borderRadius: '50%', filter: 'blur(48px)' }} />
        <div style={{ position: 'absolute', top: '60%', left: '60%', width: 96, height: 96, background: 'rgba(96,165,250,0.05)', borderRadius: '50%', filter: 'blur(32px)' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 10 }}>
        {/* Graffiti percentage */}
        <motion.h1
          className="font-graffiti text-transparent bg-clip-text bg-gradient-to-b from-blue-400 via-blue-500 to-cyan-400 animate-pulse-glow"
          style={{
            fontSize: 'clamp(5rem, 15vw, 10rem)',
            lineHeight: 1,
            WebkitTextStroke: '2px rgba(0, 136, 255, 0.3)',
          }}
        >
          {Math.floor(progress)}%
        </motion.h1>

        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 'min(90vw, 384px)' }}>
          {/* Spray text label */}
          <p className="font-spray text-blue-400/70 text-glow-blue"
             style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: 24 }}
          >
            Loading Portfolio
          </p>

          {/* Progress bar with glow */}
          <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 9999, overflow: 'hidden', position: 'relative' }}>
            <motion.div
              style={{ 
                height: '100%',
                width: `${progress}%`,
                borderRadius: 9999,
                background: 'linear-gradient(90deg, #0044aa, #0088ff, #00ccff)',
                boxShadow: '0 0 15px rgba(0, 136, 255, 0.6), 0 0 30px rgba(0, 136, 255, 0.3)',
              }}
            />
          </div>

          {/* Small decorative dots */}
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6' }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
