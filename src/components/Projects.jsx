import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Website NCS Laboratory",
    description: "Company profile and laboratory information system with booking features.",
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Sistem Rekomendasi Cafe",
    description: "A recommendation system for cafes based on user preferences and location.",
    tech: ["React.js", "Laravel API", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Admin Panel Laravel Filament",
    description: "Comprehensive admin dashboard for managing complex data relations.",
    tech: ["Laravel Filament", "Livewire", "Alpine.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    demoLink: "#"
  },
  {
    title: "Portfolio Website",
    description: "Modern monochrome personal portfolio website.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    demoLink: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-white/20 text-white/70 text-xs font-semibold tracking-widest uppercase mb-4">
            Showcase
          </div>
          <h2 className="text-4xl font-black text-white tracking-widest uppercase mb-4">PROJECTS</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/40 rounded-2xl overflow-hidden border border-white/10 group hover:border-white/30 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 h-12">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-white/5 text-gray-300 border border-white/10 text-xs font-medium rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.demoLink}
                  className="inline-flex items-center gap-2 text-white font-medium hover:text-gray-300 transition-colors"
                >
                  Live Demo <ExternalLink className="w-4 h-4" />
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
