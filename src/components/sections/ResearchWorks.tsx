import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Construction } from 'lucide-react';

export const ResearchWorks = () => {
  return (
    <section id="research" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Research Works
          </h2>
          
          <Card className="card-3d max-w-2xl mx-auto">
            <CardContent className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-6"
              >
                <Construction className="w-16 h-16 mx-auto text-primary" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="text-3xl font-semibold mb-4 text-foreground">
                  Coming Soon! 🚀
                </h3>
                <p className="text-muted-foreground text-lg">
                  Exciting research projects are in development. Stay tuned for groundbreaking work in AI and technology!
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};