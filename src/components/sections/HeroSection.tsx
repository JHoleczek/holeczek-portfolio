"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [hasAppeared, setHasAppeared] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Opóźnienie pojawienia się animacji scroll down
    const timer = setTimeout(() => {
      setHasAppeared(true);
    }, 1200);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);
  return (
    <section 
      id="hero" 
      className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden"
    >
      {/* Tło z efektem parallax */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('/assets/bg_1.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: `translateY(${scrollY * 0.5}px)`,
          willChange: 'transform'
        }}
      />
      
      {/* Overlay dla przezroczystości tła */}
      <div className="absolute inset-0 bg-background/50 z-10"></div>
      
      {/* Light streaks z prawego górnego rogu */}
      <div 
        className="absolute top-0 right-0 w-full h-full"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 85% 15%, 
            rgba(169, 248, 182, 0.3) 0%, 
            rgba(169, 248, 182, 0.2) 20%, 
            rgba(169, 248, 182, 0.1) 40%, 
            rgba(169, 248, 182, 0.05) 60%, 
            transparent 80%
          )`,
          zIndex: 15,
          pointerEvents: 'none'
        }}
      />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-6 gap-4 items-center">
          {/* Lewa strona - Logo SVG i tekst */}
          <div className="col-span-6 lg:col-span-3">
            {/* Logo SVG */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full mb-16"
            >
              <Image
                src="/assets/holeczek_logo_still.svg"
                alt="Holeczek Logo"
                width={800}
                height={200}
                className="w-full h-auto"
                priority
              />
            </motion.div>

            {/* Tekst opisowy */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-left font-semibold text-xl lg:text-2xl text-foreground/90 leading-relaxed w-full"
            >
              DTP, digital i motion design – projektuję wszystko, co można wydrukować, wyświetlić lub wprawić w ruch. Od składu katalogów po animacje logo.
            </motion.h2>
          </div>

          {/* Prawa strona - Obraz portfolio */}
          <motion.div 
            className="col-span-6 lg:col-span-3 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="w-full max-w-xl">
              <Image
                src="/assets/plytki_render_low.png"
                alt="Portfolio preview"
                width={600}
                height={480}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Animacja scroll down - strzałka na dole */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: hasAppeared && scrollY <= 300 ? 1 : 0, 
          y: hasAppeared && scrollY <= 300 ? 0 : -20 
        }}
        transition={{ duration: 0.3 }}
        style={{ pointerEvents: hasAppeared && scrollY <= 300 ? 'auto' : 'none' }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="flex flex-col items-center cursor-pointer group"
          onClick={() => {
            const aboutSection = document.getElementById('about');
            aboutSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-foreground/40 group-hover:border-foreground/60 rounded-full flex justify-center transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              className="w-1 h-3 bg-foreground/40 group-hover:bg-foreground/60 rounded-full mt-2 transition-colors duration-300"
              animate={{ y: [0, 8, 0] }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
