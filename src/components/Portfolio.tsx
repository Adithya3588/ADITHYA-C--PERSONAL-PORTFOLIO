import { useState, useEffect } from 'react';
import { Navigation } from './Navigation';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { ResearchWorks } from './sections/ResearchWorks';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';

export const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'research', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={handleSectionChange} 
      />
      
      <main>
        <Hero onSectionChange={handleSectionChange} />
        <About />
        <Projects />
        <ResearchWorks />
        <Achievements />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="py-12 border-t bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Adithya C. Crafted with passion and modern web technologies.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Built with React, TypeScript, Tailwind CSS, and Three.js
          </p>
        </div>
      </footer>
    </div>
  );
};