import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';

const About = ({ lang }) => {
  return (
    <section id="about" className="py-24 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-white/20 text-white/70 text-xs font-semibold tracking-widest uppercase mb-4">
            {lang === 'en' ? 'Who am I?' : 'Siapa Saya?'}
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-widest uppercase">
            {lang === 'en' ? 'ABOUT ME' : 'TENTANG SAYA'}
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
          
          {/* Profile Picture */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/3 flex justify-center"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 group">
              {/* Subtle Glow */}
              <div className="absolute inset-0 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500"></div>
              {/* Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border border-white/20 shadow-2xl transition-all duration-500 group-hover:border-white/40">
                <img 
                  src={profileImg} 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-2/3 text-center lg:text-left"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              {lang === 'en' ? 'Hi, I am a Fullstack Developer.' : 'Halo, saya seorang Fullstack Developer.'}
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg font-light mb-6">
              {lang === 'en' ? (
                <>
                  I am <strong className="font-bold text-white">ADYTRIA BAYU RAMADANI</strong> <span className="text-white font-semibold">Mahasiswa dan Developer</span> focused on building modern web applications. 
                  I specialize in using <span className="text-white font-semibold">Laravel</span>, <span className="text-white font-semibold">React.js</span>, and <span className="text-white font-semibold">Tailwind CSS</span> to create efficient, responsive, and aesthetic digital solutions.
                </>
              ) : (
                <>
                  Saya <strong className="font-bold text-white">ADYTRIA BAYU RAMADANI</strong> <span className="text-white font-semibold">mahasiswa dan developer</span> yang bersemangat, berfokus pada pengembangan website modern. 
                  Saya berspesialisasi dalam menggunakan <span className="text-white font-semibold">Laravel</span>, <span className="text-white font-semibold">React.js</span>, dan <span className="text-white font-semibold">Tailwind CSS</span> untuk menciptakan solusi digital yang efisien, responsif, dan estetis.
                </>
              )}
            </p>
            <p className="text-gray-400 leading-relaxed text-lg font-light">
              {lang === 'en' ? (
                "I believe that good code is not just about function, but also about delivering an exceptional User Experience. I continuously learn and keep up with the latest technological advancements to deliver the best results."
              ) : (
                "Saya percaya bahwa kode yang baik bukan hanya tentang fungsi, tetapi juga tentang memberikan pengalaman pengguna (UX) yang luar biasa. Saya terus belajar dan mengikuti perkembangan teknologi terbaru untuk memberikan hasil terbaik."
              )}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
