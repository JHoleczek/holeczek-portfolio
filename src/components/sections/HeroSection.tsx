"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { holeczekAnimation } from '../../lib/animations';
import { useNav } from '@/context/NavContext';
import { ChevronDown } from 'lucide-react';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

export function HeroSection() {
  const [showText, setShowText] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [lastPosition, setLastPosition] = useState(0);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isPauseButton, setIsPauseButton] = useState(false);
  const [isLottieComplete, setIsLottieComplete] = useState(false);
  const [isLottieStarted, setIsLottieStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setIsNavVisible } = useNav();

  const ANIMATION_TIMINGS = {
    text: 0.1,           // 100ms po rozpoczęciu Lottie
    wordDelay: 0.05,     // delay między słowami
    button: 0
  };

  const words = "TWORZĘ GRAFIKI ORAZ ANIMACJE. FILMUJE I ROBIE ZDJECIA.".split(" ");
  ANIMATION_TIMINGS.button = ANIMATION_TIMINGS.text + (words.length * ANIMATION_TIMINGS.wordDelay);

  useEffect(() => {
    setIsMounted(true);
    setIsLottieComplete(false); // Reset stanu przy montowaniu
  }, []);

  const handleLottieComplete = () => {
    console.log('Lottie animation completed');
    setIsLottieComplete(true);
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (!videoRef.current.paused) {
        setLastPosition(videoRef.current.currentTime);
        videoRef.current.pause();
        setIsPlaying(false);
        setShowText(true);
        setShowOverlay(true);
        setIsPauseButton(false);
      } else if (isPlaying) {
        videoRef.current.currentTime = lastPosition;
        videoRef.current.play().then(() => {
          setIsPlaying(true);
          setShowText(false);
          setShowOverlay(false);
          setIsPauseButton(true);
        });
      }
    }
  };

  const handleDemoClick = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = lastPosition;
      videoRef.current.muted = false;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setShowText(false);
        setShowOverlay(false);
        setIsPauseButton(true);
        setIsNavVisible(false);
      }).catch(error => console.error("Video play failed:", error));
    }
  };

  const handleVideoEnd = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      setIsPlaying(false);
      setLastPosition(0);
      setShowText(true);
      setShowOverlay(true);
      setIsPauseButton(false);
      setIsNavVisible(true);
      
      // Smooth scroll to portfolio section with 2s duration
      document.querySelector('#portfolio')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      setIsPlaying(false);
      setLastPosition(0);
      setShowText(true);
      setShowOverlay(true);
      setIsPauseButton(false);
      
      video.addEventListener('ended', handleVideoEnd);
      return () => {
        video.removeEventListener('ended', handleVideoEnd);
      };
    }
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <video
        ref={videoRef}
        className={`absolute top-0 left-0 w-full h-full object-cover z-0 ${
          isPauseButton ? 'cursor-[url(/assets/pause.png),pointer] blur-none' : 'cursor-pointer blur-[50px]'
        }`}
        src="/assets/motion_design-showreel.mp4"
        autoPlay={false}
        loop={false}
        muted
        playsInline
        onClick={handleVideoClick}
      ></video>

      {showOverlay && (
        <div 
          className={`absolute top-0 left-0 w-full h-full bg-black/80 z-10 cursor-pointer`}
          onClick={handleVideoClick}
        ></div>
      )}
      
      <motion.div 
        className="relative z-20 text-center p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col items-center space-y-16">
          {showText && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-[800px]">
                  <div className="w-full h-[150px]">
                    {isMounted && (
                      <Lottie 
                        animationData={holeczekAnimation}
                        loop={false}
                        autoplay={true}
                        className="w-full h-full"
                        onComplete={handleLottieComplete}
                        onDOMLoaded={() => setIsLottieStarted(true)}
                      />
                    )}
                  </div>
                  <div className="flex flex-wrap justify-center gap-x-2 px-10">
                    {words.map((word, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isLottieStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{
                          duration: 0.5,
                          delay: isLottieStarted ? ANIMATION_TIMINGS.text + (ANIMATION_TIMINGS.wordDelay * index) : 0,
                          type: "spring",
                          stiffness: 100
                        }}
                        className="text-[32px] font-semibold text-foreground/90"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isLottieStarted ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  duration: 0.5,
                  delay: ANIMATION_TIMINGS.button,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <Button 
                  size="lg" 
                  className="shimmer bg-primary text-primary-foreground hover:bg-primary/90 text-2xl font-bold px-10 py-8 rounded-full shadow-lg transition-transform hover:scale-105"
                  onClick={handleDemoClick}
                  aria-label="Zobacz Demo"
                >
                  Zobacz Demo
                </Button>
              </motion.div>
            </>
          )}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: [0.5, 1, 0.5],
          y: [0, 10, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <ChevronDown size={32} />
      </motion.div>
      
    </section>
  );
}
