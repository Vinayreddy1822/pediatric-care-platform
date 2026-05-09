import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Mother of two',
    content: "The care my children receive at Pebbles Pediatrics is outstanding. Dr. Jenkins is incredibly patient and always takes the time to answer all our questions. The clinic feels so welcoming, my kids actually look forward to visiting!",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 2,
    name: 'David & Emma Wilson',
    role: 'Parents of infant',
    content: "As first-time parents, we were anxious about finding the right pediatrician. The team here put us at ease from day one. Their 24/7 emergency line has been a lifesaver during late-night fevers.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Father of three',
    content: "Efficient, professional, and deeply caring. The new facility is beautiful, and the waiting times are minimal. The dedicated play areas keep the children occupied while we wait.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-24 bg-primary/5 dark:bg-slate-900 overflow-hidden">
      <div className="container px-4 mx-auto md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-secondary uppercase mb-2 block">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            What Parents Say About Us
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-primary/10 dark:text-slate-800/50">
            <Quote size={120} />
          </div>

          <div className="relative z-10 glass dark:glass-dark rounded-3xl p-8 md:p-12 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left"
              >
                
                <div className="flex-shrink-0 relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 px-3 py-1 rounded-full shadow flex gap-1">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-accent text-accent" />
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed">
                    "{testimonials[currentIndex].content}"
                  </p>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{testimonials[currentIndex].name}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{testimonials[currentIndex].role}</p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 shadow hover:shadow-md hover:text-primary transition-all flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 shadow hover:shadow-md hover:text-primary transition-all flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
