import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  GraduationCap, 
  Briefcase, 
  Activity, 
  HeartPulse, 
  Stethoscope, 
  Syringe, 
  ShieldAlert, 
  Quote, 
  CheckCircle2
} from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: '15+', icon: Briefcase },
  { label: 'Happy Patients', value: '10k+', icon: HeartPulse },
  { label: 'Certifications', value: '5+', icon: Award },
];

const qualifications = [
  { title: 'DNB Pediatrics', institution: 'National Board of Examinations', year: '2015' },
  { title: 'MBBS', institution: 'Medical College', year: '2010' },
  { title: 'PALS Certification', institution: 'Pediatric Advanced Life Support', year: '2018' },
  { title: 'Diabetes Certification', institution: 'Specialized Training', year: '2020' },
];

const timeline = [
  { role: 'Chief Pediatrician', hospital: 'Sreeda Children’s Hospital', duration: '2021 - Present' },
  { role: 'Senior Consultant', hospital: 'Mahaveer Hospital', duration: '2018 - 2021' },
  { role: 'Pediatric Specialist', hospital: 'Apollo Hospitals', duration: '2015 - 2018' },
  { role: 'Resident Doctor', hospital: 'Siva Laxmi Clinic', duration: '2012 - 2015' },
];

const expertiseList = [
  { title: 'NICU', description: 'Neonatal Intensive Care Unit', icon: Activity },
  { title: 'PICU', description: 'Pediatric Intensive Care Unit', icon: HeartPulse },
  { title: 'Child Specialist', description: 'Comprehensive pediatric care', icon: Stethoscope },
  { title: 'Vaccination', description: 'Complete immunization schedules', icon: Syringe },
  { title: 'Emergency Care', description: '24/7 emergency pediatric services', icon: ShieldAlert },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const Founder = () => {
  return (
    <section id="founder" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary-light/50 blur-[100px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-teal-100/50 blur-[100px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[60%] rounded-full bg-sky-100/50 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* 1. Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-24">
          {/* Doctor Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-3xl transform rotate-3 scale-105 opacity-20"></div>
              <div className="relative aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-700 flex items-center justify-center">
                {/* Placeholder for Doctor Image */}
                <div className="text-center text-slate-400 dark:text-slate-500">
                  <Award className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">Image Placeholder</p>
                  <p className="text-sm">Dr. Kashi Vishwanath</p>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 glass dark:glass-dark rounded-2xl p-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Founder &</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Chief Doctor</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Doctor Details */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="w-full lg:w-7/12"
          >
            <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary-dark font-medium text-sm mb-4">
              Meet Our Founder
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-slate-100">
              Dr. Kashi Vishwanath <span className="text-gradient block mt-1">Choudarapu</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              A dedicated pediatrician with a passion for delivering exceptional healthcare to children. 
              With extensive experience in specialized pediatric care, Dr. Kashi Vishwanath brings 
              compassion, expertise, and a gentle touch to every patient he treats.
            </motion.p>

            {/* Stats */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {stats.map((stat, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass dark:glass-dark rounded-2xl p-4 text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-light text-primary mb-3">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-1">{stat.value}</h3>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a href="#appointment" className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg hover:shadow-primary/30 flex items-center gap-2">
                Book Consultation
              </a>
              <a href="#contact" className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-3.5 rounded-full font-medium transition-all shadow-sm">
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* 2 & 3. Qualifications and Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          
          {/* Qualifications */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold">Education & Qualifications</h3>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualifications.map((qual, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="glass dark:glass-dark rounded-2xl p-5 border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                    <CheckCircle2 className="w-6 h-6 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{qual.year}</span>
                  </div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">{qual.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{qual.institution}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold">Clinical Experience</h3>
            </motion.div>

            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700 space-y-8">
              {timeline.map((item, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="relative">
                  <div className="absolute -left-[35px] top-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-4 border-primary ring-4 ring-white dark:ring-slate-900"></div>
                  <div className="glass dark:glass-dark p-5 rounded-2xl hover:shadow-lg transition-shadow">
                    <span className="inline-block text-xs font-bold text-primary bg-primary-light px-3 py-1 rounded-full mb-2">
                      {item.duration}
                    </span>
                    <h4 className="font-bold text-lg text-slate-800 dark:text-slate-200">{item.role}</h4>
                    <p className="text-slate-500 dark:text-slate-400">{item.hospital}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 4. Expertise Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <motion.h3 variants={fadeInUp} className="text-3xl font-bold mb-4 dark:text-white">Areas of <span className="text-gradient">Expertise</span></motion.h3>
            <motion.p variants={fadeInUp} className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium">
              Specialized care tailored for children's unique medical needs, from critical newborn care to routine immunizations.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseList.map((item, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp} 
                whileHover={{ y: -5 }}
                className="glass dark:bg-slate-800/80 dark:border-slate-700/50 p-6 rounded-2xl flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-light to-white dark:from-primary/20 dark:to-primary/5 flex items-center justify-center text-primary dark:text-primary-light mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg mb-2 dark:text-slate-200">{item.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 5. Founder Message */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark to-primary text-white p-8 md:p-12 shadow-2xl"
        >
          <div className="absolute top-0 right-0 -mt-10 -mr-10 text-white/5">
            <Quote className="w-64 h-64" />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <Quote className="w-12 h-12 text-secondary mb-6 mx-auto opacity-80" />
            <h3 className="text-2xl md:text-3xl font-heading font-light leading-relaxed mb-8">
              "Every child deserves the best start in life. My mission is to provide compassionate, 
              evidence-based medical care that ensures the health, happiness, and bright future of 
              every child who walks through our doors."
            </h3>
            <div>
              <p className="font-bold text-lg tracking-wide">Dr. Kashi Vishwanath Choudarapu</p>
              <p className="text-primary-light/80 text-sm mt-1">Founder & Chief Doctor</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Founder;
