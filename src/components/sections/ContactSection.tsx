"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Basic form submission logic (e.g., alert or console log)
    alert('Wiadomość wysłana! (symulacja)');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <motion.section 
      id="contact" 
      className="py-20 bg-background text-foreground"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-bold text-center mb-16 text-primary">Kontakt</h2>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.2 }}}}
          >
            <motion.h3 variants={itemVariants} className="text-3xl font-semibold mb-6">Skontaktuj się ze mną!</motion.h3>
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground leading-relaxed">
              Masz pytanie, pomysł na projekt lub po prostu chcesz się przywitać? Śmiało, napisz lub zadzwoń. Jestem otwarty na nowe wyzwania i współpracę.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex items-center space-x-4">
              <Mail className="w-6 h-6 text-primary" />
              <a href="mailto:hello@holeczek.dev" className="text-lg hover:text-primary transition-colors">hello@holeczek.dev</a>
            </motion.div>
            <motion.div variants={itemVariants} className="flex items-center space-x-4">
              <Phone className="w-6 h-6 text-primary" />
              <a href="tel:+48123456789" className="text-lg hover:text-primary transition-colors">+48 123 456 789</a>
            </motion.div>
            <motion.div variants={itemVariants} className="flex items-center space-x-4">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-lg">Kraków, Polska</span>
            </motion.div>
          </motion.div>

          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-6 p-8 bg-card rounded-lg shadow-xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-card-foreground">Imię i Nazwisko</Label>
              <Input type="text" id="name" name="name" required className="mt-1 bg-input border-border focus:ring-primary" placeholder="Jan Kowalski"/>
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-card-foreground">Email</Label>
              <Input type="email" id="email" name="email" required className="mt-1 bg-input border-border focus:ring-primary" placeholder="jan.kowalski@example.com"/>
            </div>
            <div>
              <Label htmlFor="message" className="text-sm font-medium text-card-foreground">Wiadomość</Label>
              <Textarea id="message" name="message" rows={5} required className="mt-1 bg-input border-border focus:ring-primary" placeholder="Twoja wiadomość..."/>
            </div>
            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-base">
              Wyślij Wiadomość
            </Button>
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
}
