import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, MapPin, Calendar, Code, Database, Globe, Smartphone } from 'lucide-react';

export const About = () => {
  const education = [
    {
      institution: "Mangalore College of Engineering and Management",
      degree: "B.E. in Computer Science and Engineering",
      cgpa: "8.15",
      location: "Mangalore, Karnataka",
      period: "Expected 2027"
    },
    {
      institution: "St. Michaels Anglo Indian Higher Secondary School",
      degree: "12th Grade, Biology",
      percentage: "95%",
      location: "Kannur, Kerala",
      period: "2023"
    }
  ];

  const experience = [
    {
      company: "CHR Solutions",
      position: "Project Intern",
      period: "Jul 2025 - Aug 2025",
      location: "Houston, Texas",
      description: "Contributing to e-learning business and technology solutions for communications service providers. Developed interactive client-side web UI using Blazor framework. Created intuitive, user-centric UI/UX designs with Figma."
    }
  ];

  const skills = {
    "Programming Languages": ["C", "C++", "Java", "Python", "SQL", "JavaScript"],
    "Frameworks & Technologies": ["React", "Node.js", "Express.js", "Flask", "MongoDB", "Firebase", "Socket.io", "Scikit-learn", "Laravel"],
    "Developer Tools": ["Git", "VS Code", "Eclipse", "IntelliJ IDEA", "PyCharm", "Jupyter", "VMware", "Vercel", "Render"],
    "Operating Systems": ["Windows", "macOS", "Linux"]
  };

  const skillIcons = {
    "Programming Languages": Code,
    "Frameworks & Technologies": Globe,
    "Developer Tools": Database,
    "Operating Systems": Smartphone
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 gradient-text">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
           Im a dedicated Computer Science undergraduate at Sahyadri College of Engineering & Management, expected to graduate in May 2027. As a Project Intern at CHR Solutions, Adithya contributed to the development of client-side web applications using Blazor and WebAssembly, focusing on delivering fast, scalable, and maintainable solutions tailored to real-world needs.
With hands-on experience in technologies such as Flask, Socket.io, and Firebase, Adithya is passionate about exploring cutting-edge web frameworks and advancing modern development practices. Their multilingual proficiency in Malayalam, English, and Hindi supports effective communication and collaboration across diverse teams.
Demonstrating a global mindset, Adithya successfully passed the JLPT N5 exam with a score of 117/180 on July 6, 2025, reflecting a growing interest in cross-cultural engagement and international collaboration.
Driven by curiosity and a commitment to innovation, Adithya continues to deepen their expertise in emerging technologies, aiming to build inclusive, high-impact solutions that shape the future of web development.



          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="card-3d h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl font-display">
                  <GraduationCap className="w-8 h-8 text-accent" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="border-l-4 border-accent pl-6 pb-6 last:pb-0"
                  >
                    <h4 className="font-semibold text-lg">{edu.institution}</h4>
                    <p className="text-accent font-medium">{edu.degree}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-2">
                      <Badge variant="secondary">
                        {edu.cgpa ? `CGPA: ${edu.cgpa}` : `${edu.percentage}`}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="card-3d h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl font-display">
                  <Code className="w-8 h-8 text-accent" />
                  Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="border-l-4 border-primary pl-6"
                  >
                    <h4 className="font-semibold text-lg">{exp.company}</h4>
                    <p className="text-primary font-medium">{exp.position}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-3 text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="text-2xl font-display text-center">
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {Object.entries(skills).map(([category, skillList], index) => {
                  const IconComponent = skillIcons[category as keyof typeof skillIcons];
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="space-y-4"
                    >
                      <h4 className="font-semibold text-lg flex items-center gap-2">
                        <IconComponent className="w-5 h-5 text-accent" />
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skillList.map((skill, skillIndex) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.05 * skillIndex }}
                          >
                            <Badge 
                              variant="outline" 
                              className="btn-3d hover:bg-accent hover:text-accent-foreground transition-colors"
                            >
                              {skill}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};