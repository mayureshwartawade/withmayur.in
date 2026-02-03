import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FaReact, FaNodeJs, FaGitAlt, FaJava
} from 'react-icons/fa';
import {
  SiMongodb, SiExpress, SiTailwindcss, SiJavascript, SiVite, SiJsonwebtokens
} from 'react-icons/si';

const skills = [
  { name: 'React.js', icon: FaReact, level: 90, color: '#61DAFB' },
  { name: 'Node.js', icon: FaNodeJs, level: 85, color: '#339933' },
  { name: 'MongoDB', icon: SiMongodb, level: 85, color: '#47A248' },
  { name: 'Express.js', icon: SiExpress, level: 85, color: '#ffffff' },
  { name: 'JavaScript', icon: SiJavascript, level: 92, color: '#F7DF1E' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 95, color: '#06B6D4' },
  { name: 'Java', icon: FaJava, level: 80, color: '#ED8B00' },
  { name: 'Git', icon: FaGitAlt, level: 88, color: '#F05032' },
  { name: 'Vite', icon: SiVite, level: 85, color: '#646CFF' },
  { name: 'JWT Auth', icon: SiJsonwebtokens, level: 80, color: '#000000' },
];

const marqueeSkills = [
  'React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript',
  'Tailwind CSS', 'REST APIs', 'Git', 'Vite', 'JWT', 'Java', 'SQL',
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-primary text-sm">02.</span>
              <h2 className="text-4xl md:text-5xl font-black">Skills & Tech</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Technologies I use to bring ideas to life
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bento-card p-5 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                    style={{ backgroundColor: `${skill.color}15` }}
                  >
                    <skill.icon className="w-5 h-5" style={{ color: skill.color }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{skill.name}</h4>
                    <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                  </div>
                </div>
                <div className="skill-meter">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                    className="skill-meter-fill"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="marquee-container py-6"
          >
            <div className="marquee-content">
              {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                <span
                  key={index}
                  className="text-4xl md:text-5xl font-black text-muted/30 whitespace-nowrap"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
