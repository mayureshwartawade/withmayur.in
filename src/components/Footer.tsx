import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa';

const socials = [
  { icon: FaLinkedinIn, href: 'https://linkedin.com/in/mayureshwartawade' },
  { icon: FaGithub, href: 'https://github.com/mayureshwartawade' },
  { icon: FaEnvelope, href: 'mailto:tawdemayureshwar@gmail.com' },
];

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-black ultra-gradient-text"
            >
              MT
            </motion.a>

            {/* Copyright */}
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                © {new Date().getFullYear()} Mayureshwar Tawade. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1 flex items-center justify-center gap-1">
                Built with <FaHeart className="text-accent w-3 h-3" /> using React & Tailwind
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="social-ultra !w-10 !h-10"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
