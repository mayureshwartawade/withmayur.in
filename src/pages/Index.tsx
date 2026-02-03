import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import HireMeButton from '@/components/HireMeButton';

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background layers */}
      <div className="ultra-gradient" />
      <div className="grid-pattern" />
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Achievements />
        <div className="section-divider" />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Hire Me Button */}
      <HireMeButton />
    </div>
  );
};

export default Index;
