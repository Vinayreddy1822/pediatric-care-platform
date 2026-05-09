import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What should I bring to my child's first appointment?",
    answer: "For your first visit, please bring your child's immunization records, any previous medical records, your insurance card, and a list of any current medications your child is taking."
  },
  {
    question: "Do you offer same-day sick appointments?",
    answer: "Yes! We reserve several slots each day specifically for sick children who need to be seen immediately. Please call our office as early as possible to secure a same-day appointment."
  },
  {
    question: "What is your policy on vaccinations?",
    answer: "We strongly believe in the effectiveness and safety of vaccines. We follow the immunization guidelines recommended by the American Academy of Pediatrics (AAP) and the CDC."
  },
  {
    question: "At what age should my child stop seeing a pediatrician?",
    answer: "We typically see patients from birth through their college years, usually up to age 21. At that point, we help transition them to an adult primary care physician."
  },
  {
    question: "Do you have separate waiting areas for sick and well children?",
    answer: "Yes, to prevent the spread of illness, we maintain separate 'Well' and 'Sick' waiting areas, as well as distinct examination rooms for contagious conditions."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="container px-4 mx-auto md:px-6 max-w-4xl">
        
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-wider text-primary uppercase mb-2 block">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-semibold text-slate-900 dark:text-white pr-8">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${openIndex === index ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
