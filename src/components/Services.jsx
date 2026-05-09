import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Syringe, Ambulance, Baby, Apple, BrainCircuit } from 'lucide-react';

const services = [
  {
    title: 'Pediatric Consultation',
    description: 'Comprehensive health check-ups and expert medical advice for children of all ages.',
    icon: <Stethoscope size={32} />,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'group-hover:border-blue-500'
  },
  {
    title: 'Vaccination Center',
    description: 'Complete immunization schedules to protect your child against preventable diseases.',
    icon: <Syringe size={32} />,
    color: 'text-teal-500',
    bg: 'bg-teal-50',
    border: 'group-hover:border-teal-500'
  },
  {
    title: 'Emergency Care',
    description: '24/7 pediatric emergency services with priority care for critical situations.',
    icon: <Ambulance size={32} />,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'group-hover:border-red-500'
  },
  {
    title: 'Neonatal Care (NICU)',
    description: 'Advanced intensive care unit specifically designed for premature and ill newborns.',
    icon: <Baby size={32} />,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    border: 'group-hover:border-purple-500'
  },
  {
    title: 'Child Nutrition',
    description: 'Dietary planning and nutritional counseling for healthy growth and development.',
    icon: <Apple size={32} />,
    color: 'text-green-500',
    bg: 'bg-green-50',
    border: 'group-hover:border-green-500'
  },
  {
    title: 'Therapy Services',
    description: 'Physical, occupational, and speech therapy tailored for developmental needs.',
    icon: <BrainCircuit size={32} />,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'group-hover:border-orange-500'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="container px-4 mx-auto md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-primary uppercase mb-2 block"
          >
            Our Departments
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6"
          >
            Comprehensive Care for Your Little Ones
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            We offer a wide range of specialized pediatric services to ensure your child receives the best possible care at every stage of their development.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className={`group bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 ${service.border}`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${service.bg} ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 transition-colors group-hover:text-primary">
                {service.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#appointment" className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-primary-dark transition-colors">
                Learn More 
                <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default Services;
