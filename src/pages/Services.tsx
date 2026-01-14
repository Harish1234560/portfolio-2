import { motion } from 'framer-motion';
import { Code, Brain, LayoutTemplate, Database, Smartphone, Cloud } from 'lucide-react';
import Layout from '../components/Layout';
import TiltCard from '../components/ui/TiltCard';

const services = [
  {
    icon: LayoutTemplate,
    title: 'Web Development',
    description: 'Modern, responsive websites with React & Next.js',
    price: 'Rs. 599/-',
  },
  {
    icon: Brain,
    title: 'AI Solutions',
    description: 'Custom AI integrations and ML models',
    price: 'Rs. 999/-',
  },
  {
    icon: Database,
    title: 'Data Analytics',
    description: 'Transform data into actionable insights',
    price: 'Rs. 799/-',
  },
  {
    icon: Code,
    title: 'API Development',
    description: 'Robust RESTful APIs with Python & Node.js',
    price: 'Rs. 699/-',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Seamless experiences across all devices',
    price: 'Rs. 499/-',
  },
  {
    icon: Cloud,
    title: 'Cloud Deployment',
    description: 'Secure hosting on AWS & Vercel',
    price: 'Rs. 399/-',
  },
];

const Services = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        {/* Background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full" />
          <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full" />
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
              My <span className="text-gradient">Services</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transforming ideas into reality with cutting-edge technology solutions
            </p>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              >
                <TiltCard 
                  className="h-full"
                  tiltAmount={12}
                  glareEnabled={false}
                >
                  <motion.div 
                    className="glass-card p-6 rounded-2xl group cursor-pointer relative overflow-hidden border border-border h-full bg-card/80 flex flex-col hover:border-primary/40 hover:bg-card/90 transition-all duration-300"
                    whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  >
                    {/* Icon */}
                    <motion.div 
                      className="w-14 h-14 rounded-2xl bg-gradient-warm flex items-center justify-center mb-4 shadow-lg"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.4 }}
                    >
                      <service.icon className="w-7 h-7 text-primary-foreground" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-foreground/80 text-sm mb-4 flex-grow group-hover:text-foreground transition-colors">
                      {service.description}
                    </p>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                      <span className="text-lg font-semibold text-primary">{service.price}</span>
                      <motion.button 
                        className="px-4 py-2 bg-primary/10 text-primary text-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Buy Now
                      </motion.button>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
