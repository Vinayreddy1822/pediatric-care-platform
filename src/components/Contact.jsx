import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900">
      <div className="container px-4 mx-auto md:px-6">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-secondary uppercase mb-2 block">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            We're Here for Your Child
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Have questions or need to schedule an appointment? Reach out to us using the contact details below.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Phone</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-1">Main: (+91) 1234567890</p>
            <p className="text-slate-600 dark:text-slate-400 font-bold">Emergency: (+91) 1234567890</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow"
          >
            <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Location</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Flat No-106, D-Block, Aparna Serenity, Pet Basheerbad, Kompally,<br />
              Hyderabad, Telangana, 500102
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow"
          >
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Hours</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-1">Mon - Fri: 9:00 AM - 1:00 PM and 5:00 PM - 8:00 PM</p>
            <p className="text-slate-600 dark:text-slate-400">Sat - Sun: 9:00 AM - 1:00 PM and 5:00 PM - 8:00 PM</p>
          </motion.div>
        </div>
        <h1>location on map</h1>
        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full h-[400px] rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 relative bg-slate-200 dark:bg-slate-800"
        >
          {/* Simulated Map Background */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Map placeholder"
            className="w-full h-full object-cover opacity-50 dark:opacity-30 grayscale"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-xl mb-4 animate-bounce">
              <MapPin size={32} />
            </div>
            <div className="bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-lg">
              <span className="font-bold text-slate-900 dark:text-white">Dr. KV Choudarapu Pediatrics</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
