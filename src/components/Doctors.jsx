import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaTwitter, FaLinkedin } from 'react-icons/fa';

const doctors = [
  {
    name: 'Dr. Sarah Jenkins',
    role: 'Chief Pediatrician',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    specialty: 'Neonatology'
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Senior Pediatric Surgeon',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    specialty: 'Pediatric Surgery'
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Child Psychologist',
    image: 'https://images.unsplash.com/photo-1594824436998-058a231db966?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    specialty: 'Developmental Care'
  },
  {
    name: 'Dr. James Wilson',
    role: 'Pediatric Cardiologist',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    specialty: 'Cardiology'
  }
];

const Doctors = () => {
  return (
    <section id="doctors" className="py-24 bg-white dark:bg-slate-900">
      <div className="container px-4 mx-auto md:px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-wider text-secondary uppercase mb-2 block"
            >
              Our Specialists
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
            >
              Meet Our Expert Doctors
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-400"
            >
              Our team of board-certified pediatricians is dedicated to providing the highest standard of care for your child.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-shrink-0"
          >
            <button className="px-6 py-3 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              View All Doctors
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[4/5]">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay with social links */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <div className="flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                      <FaLinkedin size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                      <FaTwitter size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-secondary font-medium text-sm mb-1">{doctor.role}</p>
                <p className="text-slate-500 text-sm">{doctor.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Doctors;
