import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Shield, Clock, Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden opacity-30">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="container px-4 mx-auto md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 text-primary font-semibold text-sm">
              <Heart size={16} className="animate-pulse" />
              <span>Premium Pediatric Care</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
              Nurturing Health, <br/>
              <span className="text-gradient">Inspiring Smiles.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-lg leading-relaxed">
              We provide compassionate, state-of-the-art medical care for children from newborns to adolescents in a warm, welcoming environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#appointment" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white transition-all rounded-full bg-primary hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 group">
                <Calendar size={20} />
                Book an Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-primary transition-all rounded-full bg-primary/10 hover:bg-primary/20">
                Our Services
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-12 pt-12 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-1">
                <h4 className="text-3xl font-bold text-slate-900 dark:text-white">25+</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Expert Doctors</p>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-3xl font-bold text-slate-900 dark:text-white">10k+</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Happy Patients</p>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-3xl font-bold text-slate-900 dark:text-white">15+</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-square max-w-lg mx-auto shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Pediatrician with child" 
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass dark:glass-dark px-6 py-4 rounded-2xl flex items-center gap-4 shadow-xl"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                <Shield size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Safe & Secure</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Top-tier facilities</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 glass dark:glass-dark px-6 py-4 rounded-2xl flex items-center gap-4 shadow-xl"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <Clock size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">24/7 Care</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Emergency support</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
