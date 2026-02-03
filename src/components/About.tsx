import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiLightningBolt, HiCode, HiShieldCheck, HiPuzzle } from 'react-icons/hi';

const stats = [
  { value: '9.08', label: 'CGPA', suffix: '/10' },
  { value: '45', label: 'Modules', suffix: '+' },
  { value: '2', label: 'Projects', suffix: '+' },
  { value: '94.8', label: 'SSC Score', suffix: '%' },
];

const traits = [
  { icon: HiCode, title: 'MERN Expert', desc: 'MongoDB, Express, React, Node.js' },
  { icon: HiLightningBolt, title: 'Fast Learner', desc: 'Adapts to new tech quickly' },
  { icon: HiShieldCheck, title: 'Security First', desc: 'Enterprise-grade protection' },
  { icon: HiPuzzle, title: 'Problem Solver', desc: 'Competitive programming mindset' },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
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
              <span className="font-mono text-primary text-sm">01.</span>
              <h2 className="text-4xl md:text-5xl font-black">About Me</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Main About Card - Large */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="md:col-span-2 bento-card shine-effect"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
                    <span className="text-2xl font-black text-primary-foreground">MT</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Mayureshwar Tawade</h3>
                    <p className="text-muted-foreground font-mono text-sm">@mayureshwar</p>
                  </div>
                </div>
                
                <div className="space-y-4 text-muted-foreground flex-1">
                  <p className="text-lg leading-relaxed">
                    Aspiring <span className="text-foreground font-semibold">full-stack developer</span> with 
                    hands-on experience building scalable web applications using the MERN stack.
                  </p>
                  <p>
                    Currently pursuing <span className="text-primary">B.Sc. in Computer Science</span> at 
                    College of Computer Science and IT, Latur with a strong foundation in data structures, 
                    algorithms, and problem-solving.
                  </p>
                  <p>
                    I'm passionate about creating elegant user experiences through modern design systems 
                    and building efficient, production-ready applications with enterprise-grade security.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bento-card"
            >
              <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-6">
                Quick Stats
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-black text-foreground">
                      {stat.value}
                      <span className="text-primary text-lg">{stat.suffix}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Traits Grid */}
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bento-card group"
              >
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <trait.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-1">{trait.title}</h4>
                <p className="text-sm text-muted-foreground">{trait.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
