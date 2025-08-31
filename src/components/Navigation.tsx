import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, Award, Phone, Download, Moon, Sun } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const downloadResume = () => {
    // Create a downloadable resume file
    const resumeContent = `
ADITHYA C
Full Stack Developer
Kannur, Kerala, India 670005

Contact:
Phone: +91 7012540062
Email: adithyac110@gmail.com
LinkedIn: linkedin.com/in/adithya-c-87117328Ø
GitHub: github.com/Adithya858B

EDUCATION:
- Mangalore College of Engineering and Management (B.E. in Computer Science and Engineering)
- St. Michaels Anglo Indian Higher Secondary School

EXPERIENCE:
- CHR Solutions - Project Intern (Jul 2025 - Aug 2025)

PROJECTS:
1. ASTRA(AI Powered Chatbot) - AI-driven conversational interface with Gemini API (HTML5, CSS, JavaScript, Gemini API)
2. Whisper Wall - Anonymous communication platform (React, Vite, Node.js, Socket.io, Firebase, Gemini API)
2. WellGlimpse - Health risk prediction application (Flask, Scikit-learn, React, Node.js, MongoDB, Firebase)
3. Amiverse - Inclusive learning platform for children with cognitive disabilities (React, Node.js, Firebase, Google Voice API, Vercel)

TECHNICAL SKILLS:
Programming Languages: C, C++, Java, Python, SQL, JavaScript
Frameworks & Technologies: React, Node.js, Express.js, Flask, MongoDB, Firebase, Socket.io, Scikit-learn, Laravel
Developer Tools: Git, VS Code, Eclipse, IntelliJ IDEA, PyCharm, Jupyter, VMware, Vercel, Render
Operating Systems: Windows, macOS, Linux

ACHIEVEMENTS:
- JLPT N5 Qualified (117/180) - Japanese Language Proficiency Test
- Finalist in SIH'24 Smart India Hackathon - Developed solution for soldiers and families
- Recipient of Accenture Innovation Challenge - Recognized for innovative project idea
- Participated in Production Hackathon Techletics Competition - Line-follower bot race
- Samsung Solve for Tomorrow Hackathon - Contributed to social innovation in health sector
- Sahrdaya 2025 Hackathon (Ajira, Mangalore) - Built home automation system

ORGANIZATIONS & VOLUNTEERING:
- Innovation Ambassador, MoE Innovation Cell (Jul 2025 - Aug 2025)
- Webmaster, IEEE ComSoc (Mar 2025 - Present)
- NSS Volunteer (2021 - 2025)
    `;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Adithya_C_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'research', label: 'Research Works', icon: Briefcase },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-xl sm:text-2xl font-bold gradient-text"
          >
            Adithya C
          </motion.div>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onSectionChange(item.id)}
                  className="btn-3d flex items-center gap-2 text-sm"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden xl:inline">{item.label}</span>
                </Button>
              );
            })}
          </div>

          <div className="flex lg:hidden items-center space-x-1 overflow-x-auto">
            {navItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onSectionChange(item.id)}
                  className="btn-3d flex-shrink-0"
                >
                  <Icon className="w-4 h-4" />
                </Button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              onClick={downloadResume}
              className="btn-3d glow-hover text-xs sm:text-sm"
              size="sm"
            >
              <Download className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Resume</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="btn-3d"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};