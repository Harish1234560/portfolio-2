import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Layout from '../components/Layout';
import TiltCard from '../components/ui/TiltCard';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Project Manager, TechCorp',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Harish delivered an exceptional AI solution that transformed our data analytics pipeline. His attention to detail and innovative approach exceeded our expectations.',
  },
  {
    name: 'Rajesh Kumar',
    role: 'CTO, StartupHub',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Working with Harish was a fantastic experience. He built a robust full-stack application that scaled beautifully with our growing user base.',
  },
  {
    name: 'Ananya Reddy',
    role: 'Data Scientist, Analytics Inc',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'His machine learning expertise helped us achieve 40% improvement in our prediction models. Highly recommend for any AI/ML projects!',
  },
  {
    name: 'Vikram Patel',
    role: 'CEO, Digital Solutions',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Harish has a unique ability to understand complex requirements and deliver elegant solutions. Our web application is now faster and more user-friendly.',
  },
  {
    name: 'Sneha Gupta',
    role: 'Product Lead, InnovateTech',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Professional, skilled, and always delivers on time. The career mapping app he built for us has been a game-changer for our users.',
  },
  {
    name: 'Arjun Nair',
    role: 'Tech Lead, CloudFirst',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Harish\'s technical skills combined with his collaborative approach made our project a success. The API he developed is robust and well-documented.',
  },
];

const Testimonials = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        {/* Background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full" />
        </div>

        <div className="container relative px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
              Client <span className="text-gradient">Testimonials</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              What people say about working with me
            </p>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              >
                <TiltCard tiltAmount={8} glareEnabled={false} className="h-full">
                  <motion.div 
                    className="glass-card p-6 rounded-2xl h-full flex flex-col border border-border bg-card/80 hover:border-primary/40 hover:bg-card/90 transition-all duration-300 group"
                    whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  >
                    {/* Quote Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Quote className="w-10 h-10 text-primary/30 mb-4 group-hover:text-primary transition-colors" />
                    </motion.div>
                    
                    {/* Testimonial Text */}
                    <p className="text-foreground/90 leading-relaxed flex-grow mb-6 group-hover:text-foreground transition-colors font-medium">
                      "{testimonial.text}"
                    </p>

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.2, rotate: 15 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Star className="w-4 h-4 text-primary fill-primary" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <motion.img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                        whileHover={{ scale: 1.15, borderColor: 'rgba(var(--primary), 0.5)', rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      />
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-6">
              Want to work together? Let's create something amazing!
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex px-8 py-4 bg-gradient-warm text-primary-foreground rounded-full font-medium shadow-warm hover:shadow-elevated transition-all"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
