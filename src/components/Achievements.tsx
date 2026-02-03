import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaTrophy, FaGraduationCap, FaMedal } from 'react-icons/fa';
import { HiAcademicCap } from 'react-icons/hi';

const achievements = [
  {
    icon: FaTrophy,
    title: '2nd Place',
    subtitle: 'Blind Coding Contest',
    description: 'Secured 2nd rank in college-wide competitive programming contest using C language.',
    year: '2024',
    gradient: 'from-secondary to-amber-400',
  },
  {
    icon: FaGraduationCap,
    title: '9.08 CGPA',
    subtitle: 'B.Sc. Computer Science',
    description: 'Maintaining excellent academic performance at COCSIT, Latur.',
    year: '2023-26',
    gradient: 'from-primary to-cyan-400',
  },
];

const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'College of Computer Science & IT',
    location: 'Latur, Maharashtra',
    period: '2023 - 2026',
    grade: 'CGPA: 9.08',
    current: true,
  },
];

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative">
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
              <span className="font-mono text-primary text-sm">04.</span>
              <h2 className="text-4xl md:text-5xl font-black">Achievements</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
          </motion.div>

          {/* Achievement Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-20 max-w-4xl mx-auto">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bento-card text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-muted text-xs font-mono text-muted-foreground mb-4">
                  {item.year}
                </span>
                <h3 className="text-2xl font-black text-foreground mb-1">{item.title}</h3>
                <p className="text-primary font-semibold mb-3">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <HiAcademicCap className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            <div className="relative">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.15 }}
                  className="relative pl-14 pb-10 last:pb-0"
                >
                  {/* Timeline line */}
                  {index < education.length - 1 && (
                    <div className="timeline-connector" />
                  )}

                  {/* Timeline node */}
                  <div className="timeline-node" style={{ top: '8px' }} />

                  {/* Content */}
                  <div className="bento-card">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <div className="flex items-center gap-3">
                        <h4 className="font-bold text-foreground">{edu.degree}</h4>
                        {edu.current && (
                          <span className="ultra-tag !text-xs">Current</span>
                        )}
                      </div>
                      <span className="font-mono text-sm text-primary">{edu.grade}</span>
                    </div>
                    <p className="text-muted-foreground mb-1">{edu.school}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground font-mono">
                      <span>{edu.location}</span>
                      <span>•</span>
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
