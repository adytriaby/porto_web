import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: "Fullstack Web Developer",
    issuer: "Dicoding Indonesia",
    date: "Aug 2023",
    image: "https://images.unsplash.com/photo-1523289217630-0dd16184af8e?w=800&q=80",
    link: "#"
  },
  {
    title: "React Native Developer",
    issuer: "Udemy",
    date: "Sep 2023",
    image: "https://images.unsplash.com/photo-1523289217630-0dd16184af8e?w=800&q=80",
    link: "#"
  }
];

const Certificates = ({ lang }) => {
  return (
    <section id="certificates" className="py-28 bg-black border-b border-blue-500/10 relative overflow-hidden noise-overlay">
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[120px]" />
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
            {lang === 'en' ? '// Achievements' : '// Pencapaian'}
          </div>
          <h2 className="font-graffiti text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow-blue-strong">
            {lang === 'en' ? 'CERTIFICATES' : 'SERTIFIKAT'}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-950/60 p-8 rounded-2xl border border-blue-500/10 hover:border-blue-500/40 transition-all duration-500 group flex items-start gap-6"
              style={{ boxShadow: '0 0 0 rgba(0, 136, 255, 0)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 136, 255, 0.1), 0 0 50px rgba(0, 136, 255, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 rgba(0, 136, 255, 0)';
              }}
            >
              {/* Award icon with glow */}
              <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-500/15 group-hover:border-blue-500/40 transition-all duration-500"
                   style={{ boxShadow: '0 0 15px rgba(0, 136, 255, 0.1)' }}
              >
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-graffiti text-blue-300 mb-1 group-hover:text-glow-blue transition-all duration-300">
                  {cert.title}
                </h3>
                <p className="text-gray-400 font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {cert.issuer}
                </p>
                <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {lang === 'en' ? 'Issued' : 'Diterbitkan'}: {cert.date}
                </p>
                <a
                  href={cert.link}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-cyan-300 font-semibold text-sm transition-all duration-300 group/link"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {lang === 'en' ? 'View Certificate' : 'Lihat Sertifikat'}{' '}<ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
