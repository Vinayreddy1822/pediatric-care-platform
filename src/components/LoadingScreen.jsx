import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-primary/10"
        >
          <HeartPulse className="w-12 h-12 text-primary" />
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        <h2 className="text-2xl font-bold text-slate-800">Dr. KV Choudarapu Pediatrics</h2>
        <p className="mt-2 text-slate-500">Preparing your premium experience...</p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
