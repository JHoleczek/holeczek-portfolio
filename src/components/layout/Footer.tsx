"use client";

import { motion } from 'framer-motion';
import { Github, Linkedin, Dribbble } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="bg-card text-card-foreground py-8 border-t border-border"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" aria-label="Dribbble" className="text-muted-foreground hover:text-primary transition-colors">
            <Dribbble size={24} />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Holeczek. Wszelkie prawa zastrzeżone.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Zaprojektowane z ❤️ przez Kreatywnego Ducha.
        </p>
      </div>
    </motion.footer>
  );
}
