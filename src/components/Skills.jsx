import { motion } from 'framer-motion';
import { 
  SiPython, SiCplusplus, SiFlutter, SiMongodb, SiMysql, 
  SiPostgresql, SiSupabase, SiFirebase, SiVercel, 
  SiDocker, SiGit, SiFigma, SiPostman, SiCloudflare 
} from 'react-icons/si';
import { FaCreditCard, FaJava, FaAws } from 'react-icons/fa';

const skills = [
  { name: "PYTHON", icon: SiPython, color: "#3776AB" },
  { name: "JAVA", icon: FaJava, color: "#007396" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "FLUTTER", icon: SiFlutter, color: "#02569B" },
  { name: "MONGODB", icon: SiMongodb, color: "#47A248" },
  { name: "MYSQL", icon: SiMysql, color: "#4479A1" },
  { name: "POSTGRESQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MIDTRANS", icon: FaCreditCard, color: "#0088ff" },
  { name: "XENDIT", icon: FaCreditCard, color: "#0088ff" },
  { name: "SUPABASE", icon: SiSupabase, color: "#3ECF8E" },
  { name: "FIREBASE", icon: SiFirebase, color: "#FFCA28" },
  { name: "VERCEL", icon: SiVercel, color: "#ffffff" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "DOCKER", icon: SiDocker, color: "#2496ED" },
  { name: "GIT", icon: SiGit, color: "#F05032" },
  { name: "FIGMA", icon: SiFigma, color: "#F24E1E" },
  { name: "POSTMAN", icon: SiPostman, color: "#FF6C37" },
  { name: "CLOUDFLARE", icon: SiCloudflare, color: "#F38020" }
];
const skillsRow1 = skills.slice(0, 9);
const skillsRow2 = skills.slice(9);

const Skills = ({ lang }) => {
  return (
    <section id="skills" className="py-28 bg-black overflow-hidden border-y border-blue-500/10 relative noise-overlay">
      
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block px-5 py-1.5 rounded-full border border-blue-500/25 text-blue-400/70 text-xs font-semibold tracking-[0.3em] uppercase mb-5 glow-border-blue"
               style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {lang === 'en' ? '// Tech Stack' : '// Teknologi'}
          </div>
          <h2 className="font-graffiti text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow-blue-strong">
            {lang === 'en' ? 'SKILLS' : 'KEAHLIAN'}
          </h2>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative w-full flex flex-col overflow-x-hidden py-4 gap-8 md:gap-12"
      >
        {/* Gradients to fade the edges */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
        
        {/* Marquee container 1 */}
        <div className="flex animate-marquee whitespace-nowrap">
          {[...skillsRow1, ...skillsRow1, ...skillsRow1, ...skillsRow1].map((skill, index) => (
            <div 
              key={`row1-${index}`}
              className="mx-8 md:mx-12 flex items-center justify-center gap-4 text-gray-500 hover:text-blue-400 transition-all duration-500 cursor-default group"
            >
              <skill.icon 
                className="w-8 h-8 md:w-10 md:h-10 opacity-50 group-hover:opacity-100 transition-all duration-500"
                style={{ 
                  color: 'inherit',
                  filter: 'grayscale(100%)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = skill.color;
                  e.currentTarget.style.filter = `grayscale(0%) drop-shadow(0 0 8px ${skill.color}50)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'inherit';
                  e.currentTarget.style.filter = 'grayscale(100%)';
                }}
              />
              <span className="text-xl md:text-2xl font-bold tracking-widest uppercase font-graffiti">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Marquee container 2 */}
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {[...skillsRow2, ...skillsRow2, ...skillsRow2, ...skillsRow2].map((skill, index) => (
            <div 
              key={`row2-${index}`}
              className="mx-8 md:mx-12 flex items-center justify-center gap-4 text-gray-500 hover:text-blue-400 transition-all duration-500 cursor-default group"
            >
              <skill.icon 
                className="w-8 h-8 md:w-10 md:h-10 opacity-50 group-hover:opacity-100 transition-all duration-500"
                style={{ 
                  color: 'inherit',
                  filter: 'grayscale(100%)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = skill.color;
                  e.currentTarget.style.filter = `grayscale(0%) drop-shadow(0 0 8px ${skill.color}50)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'inherit';
                  e.currentTarget.style.filter = 'grayscale(100%)';
                }}
              />
              <span className="text-xl md:text-2xl font-bold tracking-widest uppercase font-graffiti">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
