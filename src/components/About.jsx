import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Activity, Heart, ShieldPlus } from 'lucide-react';

const features = [
  {
    title: 'Expert Pediatricians',
    description: 'Board-certified doctors with years of specialized experience in child healthcare.',
    icon: <Activity className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Child-Friendly Environment',
    description: 'A comforting, playful atmosphere designed to reduce anxiety and fear.',
    icon: <Heart className="w-6 h-6 text-secondary" />,
  },
  {
    title: 'Advanced Technology',
    description: 'Equipped with the latest medical technology for accurate diagnosis and treatment.',
    icon: <ShieldPlus className="w-6 h-6 text-accent" />,
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="container px-4 mx-auto md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img
                  src="https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Doctor with child"
                  className="rounded-3xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Child smiling"
                  className="rounded-3xl shadow-lg w-full h-32 md:h-48 object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col justify-center h-32 md:h-48">
                  <h3 className="text-4xl font-bold text-primary mb-2">25+</h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Years of Excellence in Pediatric Care</p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Hospital facility"
                  className="rounded-3xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-8">
              <span className="text-sm font-bold tracking-wider text-secondary uppercase mb-2 block">About Dr. K.V.Pediatric Care</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                Your Trusted Partner in Your Child's Health Journey
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                At Dr. K.V.Pediatric Care, we understand that nothing is more important than your child's health.
                Our dedicated team of pediatric specialists is committed to providing comprehensive, compassionate,
                and personalized medical care from infancy through adolescence.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 mt-1 w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center transition-colors group-hover:bg-primary/10">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#doctors" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-primary transition-all border-2 border-primary rounded-full hover:bg-primary hover:text-white">
                Meet Our Doctors
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
