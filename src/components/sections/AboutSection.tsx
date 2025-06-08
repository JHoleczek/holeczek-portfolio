"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } }
};

export function AboutSection() {
  return (
    <motion.section 
      id="about" 
      className="py-20 bg-secondary text-secondary-foreground"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="lg:w-1/3"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 mx-auto rounded-full overflow-hidden shadow-2xl border-4 border-primary">
              <Image 
                src="https://picsum.photos/seed/profile/400/400" 
                alt="Zdjęcie profilowe" 
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint="profile portrait"
              />
            </div>
          </motion.div>
          <div className="lg:w-2/3 text-center lg:text-left">
            <h2 className="text-5xl font-bold mb-6 text-primary">O Mnie</h2>
            <p className="text-lg mb-4 leading-relaxed">
              Cześć! Jestem pasjonatem grafiki komputerowej i animacji, specjalizującym się w tworzeniu dynamicznych wizualizacji i angażujących projektów. Moja przygoda z designem zaczęła się od fascynacji możliwościami, jakie daje połączenie sztuki i technologii.
            </p>
            <p className="text-lg mb-4 leading-relaxed">
              Stale rozwijam swoje umiejętności, eksplorując nowe trendy i narzędzia, aby dostarczać świeże i innowacyjne rozwiązania. Wierzę, że dobry design to nie tylko estetyka, ale przede wszystkim skuteczne komunikowanie idei.
            </p>
            <p className="text-lg leading-relaxed">
              Poza pracą, inspiruje mnie natura, podróże i muzyka, co często znajduje odzwierciedlenie w moich projektach. Zapraszam do zapoznania się z moim portfolio!
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
