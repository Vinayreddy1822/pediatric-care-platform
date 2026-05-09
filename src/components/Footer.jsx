import React from 'react';
import { Stethoscope, Send } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 border-t border-slate-800">
      <div className="container px-4 mx-auto md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Stethoscope size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Dr. KV Choudarapu <span className="text-primary">Pediatrics</span>
              </span>
            </a>
            <p className="text-slate-400 leading-relaxed">
              Providing compassionate, state-of-the-art medical care for children from newborns to adolescents in a warm, welcoming environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-slate-400 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#doctors" className="text-slate-400 hover:text-primary transition-colors">Meet the Doctors</a></li>
              <li><a href="#appointment" className="text-slate-400 hover:text-primary transition-colors">Book Appointment</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Patient Portal</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Departments</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Pediatric Consultation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Vaccination Center</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Emergency Care</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Neonatal Care (NICU)</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">Child Nutrition</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4">Subscribe to our newsletter for health tips and clinic updates.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-primary"
              />
              <button 
                type="submit" 
                className="px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-colors flex items-center justify-center shrink-0"
              >
                <Send size={20} />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Dr. KV Choudarapu Pediatrics. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
