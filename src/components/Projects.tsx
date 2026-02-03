import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGithub, FaExternalLinkAlt, FaLock, FaCreditCard, FaChartLine } from 'react-icons/fa';
import { HiSparkles, HiLightningBolt } from 'react-icons/hi';

const projects = [
  {
    title: 'FinanceHub',
    subtitle: 'Premium Asset Management Platform',
    description: 'A full-stack wealth management platform with 45+ functional modules including real-time balance synchronization, budget tracking, and comprehensive financial analytics.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    features: [
      { icon: FaChartLine, text: 'Real-time analytics' },
      { icon: FaLock, text: 'Enterprise security' },
      { icon: FaCreditCard, text: 'Budget tracking' },
    ],
    status: 'In Progress',
    featured: true,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
  {
    title: 'Task Management App',
    subtitle: 'Productivity & Collaboration Tool',
    description: 'Full-featured task management system with drag-and-drop boards, real-time collaboration, team workspaces, and deadline tracking.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    status: 'Completed',
    featured: false,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
  {
    title: 'Weather Dashboard',
    subtitle: 'Real-time Weather Tracking',
    description: 'Interactive weather application with 7-day forecasts, location-based weather data, beautiful UI animations, and weather alerts.',
    tech: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
    status: 'Completed',
    featured: false,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
  {
    title: 'Portfolio Website',
    subtitle: 'Personal Brand Showcase',
    description: 'Modern, responsive portfolio with glassmorphism design, smooth animations, dark mode, and optimized performance.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    status: 'Completed',
    featured: false,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
  {
    title: 'Blog Platform',
    subtitle: 'Content Management System',
    description: 'Full-stack blogging platform with markdown support, user authentication, comment system, and admin dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    status: 'Completed',
    featured: false,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
  {
    title: 'Chat Application',
    subtitle: 'Real-time Messaging',
    description: 'Real-time chat app with private messaging, group chats, file sharing, typing indicators, and online status.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    status: 'Completed',
    featured: false,
    github: 'https://github.com/mayureshwartawade',
    demo: '#',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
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
              <span className="font-mono text-primary text-sm">03.</span>
              <h2 className="text-4xl md:text-5xl font-black">Featured Work</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Projects that showcase my development journey
            </p>
          </motion.div>

          {/* Featured Project */}
          {projects.filter(p => p.featured).map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <div className="bento-card p-8 md:p-12 relative overflow-hidden shine-effect">
                {/* Featured Badge */}
                <div className="absolute top-6 right-6">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30">
                    <HiSparkles className="text-secondary" />
                    <span className="text-xs font-mono text-secondary font-semibold">Featured</span>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  {/* Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="ultra-tag">{project.status}</span>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-black text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-primary font-semibold mb-4">{project.subtitle}</p>
                    <p className="text-muted-foreground mb-8">{project.description}</p>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {project.features?.map((feature, i) => (
                        <div key={i} className="text-center">
                          <div className="w-10 h-10 mx-auto rounded-xl bg-muted flex items-center justify-center mb-2">
                            <feature.icon className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-xs text-muted-foreground">{feature.text}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span key={t} className="ultra-tag">{t}</span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4">
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-muted border border-border hover:border-primary/50 transition-colors"
                      >
                        <FaGithub />
                        <span className="font-medium">Source Code</span>
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="ultra-button flex items-center gap-2 !px-5 !py-3"
                      >
                        <HiLightningBolt />
                        <span>Live Demo</span>
                      </motion.a>
                    </div>
                  </div>

                  {/* Visual */}
                  <div className="relative">
                    <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border border-border flex items-center justify-center overflow-hidden">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
                          <span className="text-4xl font-black text-primary-foreground">FH</span>
                        </div>
                        <p className="text-muted-foreground font-mono text-sm">Preview Coming Soon</p>
                      </div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-3xl bg-primary/20" />
                    <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-3xl bg-secondary/15" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.filter(p => !p.featured).map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bento-card group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`ultra-tag ${project.status === 'Completed' ? '!text-secondary !border-secondary/30 !bg-secondary/10' : ''}`}>
                    {project.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <a href={project.github} className="social-ultra !w-9 !h-9">
                      <FaGithub size={16} />
                    </a>
                    <a href={project.demo} className="social-ultra !w-9 !h-9">
                      <FaExternalLinkAlt size={14} />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                <p className="text-sm text-primary mb-3">{project.subtitle}</p>
                <p className="text-muted-foreground text-sm mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
