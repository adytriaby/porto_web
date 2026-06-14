import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Website NCS Laboratory",
    description: {
      en: "Company profile and laboratory information system with booking features.",
      id: "Company profile dan sistem informasi laboratorium dengan fitur pemesanan."
    },
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Sistem Rekomendasi Cafe",
    description: {
      en: "A recommendation system for cafes based on user preferences and location.",
      id: "Sistem rekomendasi kafe berdasarkan preferensi pengguna dan lokasi."
    },
    tech: ["React.js", "Laravel API", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Admin Panel Laravel Filament",
    description: {
      en: "Comprehensive admin dashboard for managing complex data relations.",
      id: "Dashboard admin komprehensif untuk mengelola relasi data yang kompleks."
    },
    tech: ["Laravel Filament", "Livewire", "Alpine.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Portfolio Website",
    description: {
      en: "Modern graffiti-styled personal portfolio website.",
      id: "Website portfolio pribadi dengan gaya grafiti modern."
    },
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    demoLink: "#"
  }
];

const Projects = ({ lang }) => {
  return (
    <section id="projects" className="py-28 bg-black border-b border-blue-500/10 relative overflow-hidden noise-overlay">
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px]" />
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
            {lang === 'en' ? '// Showcase' : '// Portofolio'}
          </div>
          <h2 className="font-graffiti text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow-blue-strong">
            {lang === 'en' ? 'PROJECTS' : 'PROYEK'}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-zinc-950/60 rounded-2xl overflow-hidden border border-blue-500/10 hover:border-blue-500/40 transition-all duration-500"
              style={{
                boxShadow: '0 0 0 rgba(0, 136, 255, 0)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 136, 255, 0.1), 0 0 60px rgba(0, 136, 255, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 rgba(0, 136, 255, 0)';
              }}
            >
              <div className="relative h-64 overflow-hidden">
                {/* Blue overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-black/60 group-hover:from-transparent group-hover:to-black/30 transition-all z-10 duration-700" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-graffiti text-blue-300 mb-3 group-hover:text-glow-blue transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 h-12" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {project.description[lang] || project.description.en}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span 
                      key={t} 
                      className="px-3 py-1 bg-blue-500/5 text-blue-300/80 border border-blue-500/15 text-xs font-medium rounded-md hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-300"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.demoLink}
                  className="inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-cyan-300 transition-colors duration-300 group/link"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {lang === 'en' ? 'Live Demo' : 'Lihat Demo'}{' '}
                  <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
