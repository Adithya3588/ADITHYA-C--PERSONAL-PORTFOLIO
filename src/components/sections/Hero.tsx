import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Scene3D } from '../3d/Scene3D';
import { useState, useEffect } from 'react';
import adithyaPhoto from '@/assets/adithya-photo.png';

interface HeroProps {
  onSectionChange: (section: string) => void;
}

export const Hero = ({ onSectionChange }: HeroProps) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    'Full Stack Developer',
    'React Specialist', 
    'AI Enthusiast',
    'Blazor Expert',
    'Problem Solver',
    'Tech Innovator'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    onSectionChange(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <Scene3D />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left order-2 md:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-accent font-semibold mb-4 text-lg"
            >
              Hello, I'm
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
              style={{ 
                background: 'linear-gradient(135deg, #e11d48, #f59e0b)', 
                backgroundClip: 'text', 
                WebkitBackgroundClip: 'text', 
                color: 'transparent' 
              }}
            >
              Adithya C
            </motion.h1>
            
            <motion.h2
              key={titleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground mb-6 h-12 flex items-center justify-center md:justify-start"
            >
              {titles[titleIndex]}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl"
            >
              JLPT N5 Qualified • Blazor Enthusiast • Developing Robust Solutions
              <br />
              Specializing in React, Node.js, and cutting-edge web technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start mb-8"
            >
              <Button
                onClick={() => scrollToSection('projects')}
                className="btn-3d glow-hover px-6 sm:px-8 py-3 text-base sm:text-lg"
              >
                View Projects
                <ExternalLink className="w-5 h-5 ml-2" />
              </Button>
              
              <Button
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="btn-3d px-6 sm:px-8 py-3 text-base sm:text-lg"
              >
                Contact Me
                <Mail className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <Button
                variant="ghost"
                size="icon"
                className="btn-3d w-12 h-12 rounded-full"
                onClick={() => window.open('https://github.com/Adithya858B', '_blank')}
              >
                <Github className="w-6 h-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="btn-3d w-12 h-12 rounded-full"
                onClick={() => window.open('https://linkedin.com/in/adithya-c-87117328Ø', '_blank')}
              >
                <Linkedin className="w-6 h-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="btn-3d w-12 h-12 rounded-full"
                onClick={() => window.open('mailto:adithyac110@gmail.com', '_blank')}
              >
                <Mail className="w-6 h-6" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center order-1 md:order-2"
          >
            <div className="relative">
              <motion.div
                className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden card-3d"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={adithyaPhoto} 
                  alt="Adithya C" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
              </motion.div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-glow card-3d flex items-center justify-center"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-white font-bold">JS</span>
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-glow card-3d flex items-center justify-center"
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <span className="text-white font-bold">⚛️</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scrollToSection('about')}
          className="animate-bounce"
        >
          <ArrowDown className="w-6 h-6" />
        </Button>
      </motion.div>
    </section>
  );
};