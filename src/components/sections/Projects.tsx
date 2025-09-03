import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Calendar } from 'lucide-react';
import WellGlimpseImg from '../../assets/Screenshot 2025-09-03 200708.png';
import AmiverseImg from '../../assets/Screenshot 2025-09-03 202706.png';
import WhisperWallImg from '../../assets/Screenshot 2025-09-03 203318.png';
import AstraImg from '../../assets/Screenshot 2025-09-03 203851.png';

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Whisper Wall",
      period: "Jul 2025 - Aug 2025",
      description: "Developed anonymous communication platform with advanced moderation capabilities. Implemented unique login system using 4-digit code combined with date of birth. Utilized Firestore real-time database and integrated Gemini API chatbot.",
      technologies: ["React", "Vite", "Node.js", "Socket.io", "Firebase", "Gemini API"],
      category: "Full Stack Web Application",
      features: [
        "Anonymous communication platform",
        "Advanced moderation capabilities", 
        "Unique 4-digit login system",
        "Real-time database integration",
        "AI chatbot integration"
      ]
    },
    {
      title: "Amiverse",
      period: "Jul 2025 - Aug 2025",
      description: "Created dual login system for both children with cognitive disabilities and parents with separate interfaces. Designed intuitive learning platform for children with cognitive abilities. Implemented Firebase real-time database and integrated Google Voice API.",
      technologies: ["React", "Node.js", "Firebase", "Google Voice API", "Vercel"],
      category: "Inclusive Learning Platform",
      features: [
        "Dual login system for families",
        "Cognitive disabilities support",
        "Intuitive learning interface",
        "Voice integration",
        "Real-time progress tracking"
      ]
    },
    {
      title: "WellGlimpse",
      period: "May 2025 - Jul 2025",
      description: "Built AI-powered application for diabetes risk prediction using machine learning. Implemented OCR-based system for medical report analysis and data extraction. Integrated Gemini API for personalized health recommendations.",
      technologies: ["Flask", "Scikit-learn", "React", "Node.js", "MongoDB", "Firebase"],
      category: "AI/ML Health Application",
      features: [
        "Diabetes risk prediction using ML",
        "OCR for medical report analysis",
        "Personalized health recommendations",
        "Advanced data visualization",
        "Secure patient data management"
      ]
    },
    {
      title: "ASTRA (AI Powered Chatbot)",
      period: "Jan 2025 - Feb 2025", 
      description: "Astra is an innovative chatbot that leverages the power of artificial intelligence to provide users with a conversational interface. Built using the Gemini API, Astra's core functionality is driven by cutting-edge natural language processing (NLP) capabilities.",
      technologies: ["Gemini API", "HTML5", "CSS", "JavaScript", "AI", "NLP"],
      category: "AI Chatbot Application",
      features: [
        "Intelligent context-aware conversations",
        "User-friendly sleek interface", 
        "Gemini API integration for NLP",
        "Dynamic functionality and interactivity",
        "Precision in query responses"
      ]
    }
  ];

  // Show only first 3 if showAll is false
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of innovative solutions I've built using modern technologies, 
            focusing on user experience and robust functionality.
          </p>
        </motion.div>

        <div className="grid gap-12">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="card-3d overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  {/* Project Info */}
                  <div className="space-y-6">
                    <div>
                      <Badge variant="secondary" className="mb-3">
                        {project.category}
                      </Badge>
                      <CardTitle className="text-2xl font-display mb-3">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <Calendar className="w-4 h-4" />
                        {project.period}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <div className="w-2 h-2 rounded-full bg-accent" />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                        >
                          <Badge variant="outline" className="btn-3d">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      {project.title === "WellGlimpse" ? (
                        <>
                          <Button
                            asChild
                            className="btn-3d glow-hover"
                          >
                            <a href="https://wellglimpse.vercel.app" target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="btn-3d"
                          >
                            <a href="https://github.com/Adithya3588" target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Source Code
                            </a>
                          </Button>
                        </>
                      ) : project.title === "Whisper Wall" ? (
                        <>
                          <Button
                            asChild
                            className="btn-3d glow-hover"
                          >
                            <a href="https://drive.google.com/file/d/1oZEcj0oZ8b_VGMgX-hFYcspe9cKlfPdw/view" target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View Project Report
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="btn-3d"
                          >
                            <a href="https://github.com/Adithya3588" target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Source Code
                            </a>
                          </Button>
                        </>
                      ) : project.title === "Amiverse" ? (
                        <>
                          <Button
                            asChild
                            className="btn-3d glow-hover"
                          >
                            <a href="https://amiverse-6jf6.vercel.app/" target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="btn-3d"
                          >
                            <a href="https://github.com/Adithya3588" target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Source Code
                            </a>
                          </Button>
                        </>
                      ) : project.title === "ASTRA (AI Powered Chatbot)" ? (
                        <>
                          <Button
                            asChild
                            className="btn-3d glow-hover"
                          >
                            <a href="https://www.linkedin.com/posts/adithya-c-871173289_astra-aichatbot-teamwork-activity-7298737865079824384-olk4?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEX4LBUBtA1Vq1XDI8m3OKOVLCBI4e59Ezk" target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            className="btn-3d"
                          >
                            <a href="https://github.com/Adithya3588" target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Source Code
                            </a>
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button className="btn-3d glow-hover">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Button>
                          <Button variant="outline" className="btn-3d">
                            <Github className="w-4 h-4 mr-2" />
                            Source Code
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Project Visual */}
                  <div className="flex items-center justify-center">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-full h-64 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 card-3d flex items-center justify-center">
                        {project.title === "WellGlimpse" ? (
                          <img
                            src={WellGlimpseImg}
                            alt="WellGlimpse Preview"
                            className="object-cover w-full h-full rounded-lg"
                            style={{ maxHeight: '16rem', maxWidth: '100%' }}
                          />
                        ) : project.title === "Amiverse" ? (
                          <img
                            src={AmiverseImg}
                            alt="Amiverse Preview"
                            className="object-cover w-full h-full rounded-lg"
                            style={{ maxHeight: '16rem', maxWidth: '100%' }}
                          />
                        ) : project.title === "Whisper Wall" ? (
                          <img
                            src={WhisperWallImg}
                            alt="Whisper Wall Preview"
                            className="object-cover w-full h-full rounded-lg"
                            style={{ maxHeight: '16rem', maxWidth: '100%' }}
                          />
                        ) : project.title === "ASTRA (AI Powered Chatbot)" ? (
                          <img
                            src={AstraImg}
                            alt="Astra Preview"
                            className="object-cover w-full h-full rounded-lg"
                            style={{ maxHeight: '16rem', maxWidth: '100%' }}
                          />
                        ) : (
                          <div className="text-6xl opacity-50">
                            {index === 0 && "🤖"}
                            {index === 1 && "💬"}
                            {index === 2 && "🏥"}
                            {index === 3 && "🎓"}
                          </div>
                        )}
                      </div>
                      
                      {/* Floating Tech Icons */}
                      <motion.div
                        className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-accent card-3d flex items-center justify-center text-white font-bold text-sm"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        {project.technologies[0].slice(0, 2)}
                      </motion.div>
                      
                      <motion.div
                        className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-primary card-3d flex items-center justify-center text-white font-bold text-xs"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      >
                        {project.technologies[1]?.slice(0, 2) || "JS"}
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View More / View Less Button */}
        {projects.length > 3 && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAll(!showAll)}
              className="btn-3d glow-hover"
            >
              {showAll ? "View Less Projects" : "View More Projects"}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
