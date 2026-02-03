import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi';

const HireMeButton = () => {
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="hire-float flex items-center gap-2"
    >
      <HiSparkles className="text-lg" />
      <span>Hire Me</span>
    </motion.a>
  );
};

export default HireMeButton;
