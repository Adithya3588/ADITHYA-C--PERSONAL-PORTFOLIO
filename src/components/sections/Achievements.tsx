import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Award, Users, Lightbulb, Calendar, MapPin } from 'lucide-react';

export const Achievements = () => {
  const achievements = [
    {
      title: "JLPT N5 Qualified",
      score: "117/180",
      description: "Japanese Language Proficiency Test",
      date: "Aug 2025",
      icon: Award,
      category: "Certification",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Smart India Hackathon Finalist",
      description: "Developed solution for soldiers and families",
      date: "Jun 2025",
      icon: Trophy,
      category: "Competition",
      color: "from-blue-400 to-purple-500"
    },
    {
      title: "Accenture Innovation Challenge",
      description: "Recipient - Recognized for innovative project idea",
      date: "Aug 2021",
      icon: Lightbulb,
      category: "Recognition",
      color: "from-green-400 to-blue-500"
    },
    {
      title: "Production Hackathon Techletics",
      description: "Participated in Production Hackathon Techletics Competition - Line-follower bot race",
      date: "Aug 2022",
      icon: Trophy,
      category: "Competition",
      color: "from-purple-400 to-pink-500"
    },
    {
      title: "Samsung Solve for Tomorrow Hackathon",
      description: "Contributed to social innovation in health sector",
      date: "May 2025",
      icon: Lightbulb,
      category: "Social Impact",
      color: "from-cyan-400 to-blue-500"
    },
    {
      title: "Sahrdaya 2025 Hackathon",
      description: "Built home automation system (Ajira, Mangalore)",
      date: "Apr 2025",
      icon: Trophy,
      category: "Innovation",
      color: "from-indigo-400 to-purple-500"
    }
  ];

  const organizations = [
    {
      title: "Innovation Ambassador",
      organization: "MoE Innovation Cell",
      description: "Completed 16 sessions on innovation, entrepreneurship, and design thinking",
      period: "Jul 2025 - Aug 2025",
      icon: Lightbulb
    },
    {
      title: "Webmaster",
      organization: "IEEE ComSoc",
      description: "Maintain official chapter website and published event information",
      period: "Mar 2025 - Present",
      icon: Users
    },
    {
      title: "NSS Volunteer",
      organization: "National Service Scheme",
      description: "Completed 340+ hours of community service including underprivileged support",
      period: "2021 - 2025",
      icon: Users
    }
  ];

  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of awards, certifications, and recognitions that highlight my 
            commitment to excellence and continuous learning.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-3d h-full group hover:glow-primary transition-all duration-300">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <Badge variant="outline" className="w-fit mb-2">
                      {achievement.category}
                    </Badge>
                    <CardTitle className="text-xl font-display">
                      {achievement.title}
                    </CardTitle>
                    {achievement.score && (
                      <div className="text-accent font-semibold">
                        Score: {achievement.score}
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {achievement.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {achievement.date}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Organizations & Volunteering */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-display text-3xl font-bold mb-8 text-center">
            Organizations & Volunteering
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {organizations.map((org, index) => {
              const Icon = org.icon;
              return (
                <motion.div
                  key={org.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className="card-3d h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{org.title}</CardTitle>
                          <p className="text-accent font-medium">{org.organization}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        {org.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {org.period}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};