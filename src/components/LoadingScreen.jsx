import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 2 seconds duration to reach 100
    const duration = 2000;
    const intervalTime = 25; 
    const step = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 300); 
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <div className="flex flex-col items-center">
        <motion.h1 
          className="text-8xl md:text-9xl font-black text-white tracking-tighter"
        >
          {Math.floor(progress)}%
        </motion.h1>
        
        <div className="mt-8 flex flex-col items-center w-64 md:w-80">
          <p className="text-gray-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-4">
            Loading Portfolio
          </p>
          <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-white"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
