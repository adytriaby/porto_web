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

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-white/20 text-white/70 text-xs font-semibold tracking-widest uppercase mb-4">
            Achievements
          </div>
          <h2 className="text-4xl font-black text-white tracking-widest uppercase mb-4">CERTIFICATES</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/40 p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all group flex items-start gap-6"
            >
              <div className="w-16 h-16 bg-white/5 border border-white/10 text-white rounded-xl flex items-center justify-center shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-gray-400 font-medium mb-1">
                  {cert.issuer}
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Issued: {cert.date}
                </p>
                <a 
                  href={cert.link}
                  className="inline-flex items-center gap-2 text-white hover:text-gray-300 font-medium text-sm transition-colors"
                >
                  View Certificate <ExternalLink className="w-4 h-4" />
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
