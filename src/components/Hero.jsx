import { motion } from 'framer-motion';

const Hero = ({ lang }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-10 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="inline-block px-5 py-1.5 rounded-full border border-white/20 text-white/70 text-xs font-semibold tracking-widest mb-8 uppercase"
          >
            {lang === 'en' ? 'Who am I?' : 'Siapa Saya?'}
          </motion.div>
          
          <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-tighter leading-[0.9] text-white uppercase">
            FULLSTACK<br />DEVELOPER.
          </h1>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
