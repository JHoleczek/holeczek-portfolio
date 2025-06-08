'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingAnimation = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Symuluje ładowanie strony
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 sekundy animacji ładowania

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          {/* Tło z delikatnym gradientem */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />
          
          {/* Główna animacja */}
          <div className="relative flex flex-col items-center space-y-8">
            {/* Logo lub inicjały */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                duration: 1,
                ease: "easeOut",
                type: "spring",
                stiffness: 100
              }}
              className="w-20 h-20 border-4 border-accent rounded-full flex items-center justify-center bg-accent/10"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="text-2xl font-bold text-accent"
              >
                JH
              </motion.span>
            </motion.div>

            {/* Pasek ładowania */}
            <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ 
                  duration: 1.5,
                  ease: "easeInOut",
                  delay: 0.3
                }}
                className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full"
              />
            </div>

            {/* Tekst ładowania */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.3 }}
              className="text-sm text-muted-foreground font-medium"
            >
              Ładowanie portfolio...
            </motion.p>

            {/* Animowane kropki */}
            <div className="flex space-x-1">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.8, opacity: 0.4 }}
                  animate={{ 
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.4, 1, 0.4]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: index * 0.2,
                    ease: "easeInOut"
                  }}
                  className="w-2 h-2 bg-accent rounded-full"
                />
              ))}
            </div>
          </div>

          {/* Efekt świetlny w tle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1.5, 2] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-radial from-accent/20 via-transparent to-transparent"
            style={{
              background: `radial-gradient(circle at center, rgba(169, 248, 182, 0.1) 0%, transparent 70%)`
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
