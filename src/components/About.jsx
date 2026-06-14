import { motion } from 'framer-motion';
import profileImg from '../assets/aku.jpg';

const About = ({ lang }) => {
  return (
    <section id="about" className="py-28 bg-black border-t border-blue-500/10 relative overflow-hidden noise-overlay">
      
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-blue-500/25 text-blue-400/70 text-xs font-semibold tracking-[0.3em] uppercase mb-5 glow-border-blue"
               style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {lang === 'en' ? '// Who am I?' : '// Siapa Saya?'}
          </div>
          <h2 className="font-graffiti text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow-blue-strong">
            {lang === 'en' ? 'ABOUT ME' : 'TENTANG SAYA'}
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
          
          {/* Profile Picture */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/3 flex justify-center"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 group">
              {/* Blue glow behind image */}
              <div className="absolute inset-0 bg-blue-500/15 rounded-full blur-2xl group-hover:bg-blue-400/25 transition-all duration-700 scale-110" />
              
              {/* Rotating border ring */}
              <motion.div
                className="absolute -inset-3 rounded-full border border-blue-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{
                  background: 'conic-gradient(from 0deg, transparent, rgba(0, 136, 255, 0.15), transparent, transparent)',
                }}
              />

              {/* Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-blue-500/30 shadow-2xl transition-all duration-500 group-hover:border-blue-400/60"
                   style={{ boxShadow: '0 0 30px rgba(0, 136, 255, 0.15)' }}
              >
                <img 
                  src={profileImg} 
                  alt="Adytria Bayu Ramadani" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                {/* Blue tint overlay */}
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-all duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-2/3 text-center lg:text-left"
          >
            <h3 className="font-graffiti text-2xl sm:text-3xl text-blue-300 mb-6 text-glow-blue">
              {lang === 'en' ? 'Hi, I am a Fullstack Developer.' : 'Halo, saya seorang Fullstack Developer.'}
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg font-light mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              {lang === 'en' ? (
                <>
                  I am <strong className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">ADYTRIA BAYU RAMADANI</strong>, <span className="text-blue-300 font-semibold">a student and developer</span> focused on building modern web applications. 
                  I specialize in using <span className="text-blue-400 font-semibold">Laravel</span>, <span className="text-cyan-400 font-semibold">React.js</span>, and <span className="text-blue-300 font-semibold">Tailwind CSS</span> to create efficient, responsive, and aesthetic digital solutions.
                </>
              ) : (
                <>
                  Saya <strong className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">ADYTRIA BAYU RAMADANI</strong> <span className="text-blue-300 font-semibold">mahasiswa dan developer</span> yang bersemangat, berfokus pada pengembangan website modern. 
                  Saya berspesialisasi dalam menggunakan <span className="text-blue-400 font-semibold">Laravel</span>, <span className="text-cyan-400 font-semibold">React.js</span>, dan <span className="text-blue-300 font-semibold">Tailwind CSS</span> untuk menciptakan solusi digital yang efisien, responsif, dan estetis.
                </>
              )}
            </p>
            <p className="text-gray-400 leading-relaxed text-lg font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
              {lang === 'en' ? (
                "I believe that good code is not just about function, but also about delivering an exceptional User Experience. I continuously learn and keep up with the latest technological advancements to deliver the best results."
              ) : (
                "Saya percaya bahwa kode yang baik bukan hanya tentang fungsi, tetapi juga tentang memberikan pengalaman pengguna (UX) yang luar biasa. Saya terus belajar dan mengikuti perkembangan teknologi terbaru untuk memberikan hasil terbaik."
              )}
            </p>

            {/* Decorative spray paint line */}
            <div className="mt-8 w-32 h-[2px] mx-auto lg:mx-0" 
                 style={{ 
                   background: 'linear-gradient(90deg, #0088ff, #00ccff, transparent)',
                   boxShadow: '0 0 10px rgba(0, 136, 255, 0.3)',
                 }} 
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
