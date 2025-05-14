"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Sprawdź początkową pozycję

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Przezroczyste linki widoczne na górze */}
      <div className={`fixed top-6 left-0 right-0 z-50 transition-opacity duration-300 ${
        !isAtTop ? 'opacity-0 pointer-events-none' : 'opacity-50 hover:opacity-100'
      }`}>
        <div className="container mx-auto px-4">
          <div className="hidden md:flex justify-center gap-8 -ml-6">
            <Link href="#portfolio" className="text-white hover:text-primary transition-colors">
              PORTFOLIO
            </Link>
            <Link href="#about" className="text-white hover:text-primary transition-colors">
              O MNIE
            </Link>
            <Link href="#contact" className="text-white hover:text-primary transition-colors">
              KONTAKT
            </Link>
          </div>
        </div>
      </div>

      {/* Główny navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md py-6 transition-opacity duration-300 ${
        isAtTop ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex-none -mt-1">
              <Image 
                src="/assets/icons/icon_hol.svg" 
                alt="Holeczek Logo" 
                width={40} 
                height={40}
                className="hover:opacity-80"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex flex-1 justify-center gap-8">
              <Link href="#portfolio" className="text-foreground hover:text-primary transition-colors">
                PORTFOLIO
              </Link>
              <Link href="#about" className="text-foreground hover:text-primary transition-colors">
                O MNIE
              </Link>
              <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
                KONTAKT
              </Link>
            </div>

            {/* Desktop Social Icons */}
            <div className="hidden md:flex flex-none items-center gap-4">
              <Link href="https://behance.net" className="transition-all hover:scale-110" target="_blank" rel="noopener noreferrer">
                <Image 
                  src="/assets/icons/icon_behance.svg" 
                  alt="Behance" 
                  width={24} 
                  height={24} 
                  className="transition-all hover:fill-primary [&:hover]:fill-[#22c55e]"
                />
              </Link>
              <Link href="https://instagram.com" className="transition-all hover:scale-110" target="_blank" rel="noopener noreferrer">
                <Image 
                  src="/assets/icons/icon_instagram.svg" 
                  alt="Instagram" 
                  width={24} 
                  height={24}
                  className="transition-all hover:fill-primary [&:hover]:fill-[#22c55e]"
                />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="p-2">
                    <Menu className="w-6 h-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-background/95 backdrop-blur-md">
                  <div className="flex flex-col gap-6 pt-10">
                    <Link href="#portfolio" className="text-foreground/90 text-lg py-2 transition-colors hover:text-primary">
                      PORTFOLIO
                    </Link>
                    <Link href="#about" className="text-foreground/90 text-lg py-2 transition-colors hover:text-primary">
                      O MNIE
                    </Link>
                    <Link href="#contact" className="text-foreground/90 text-lg py-2 transition-colors hover:text-primary">
                      KONTAKT
                    </Link>
                    <div className="flex gap-4 pt-4">
                      <Link href="https://behance.net" target="_blank" rel="noopener noreferrer">
                        <Image src="/assets/icons/icon_behance.svg" alt="Behance" width={24} height={24} />
                      </Link>
                      <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <Image src="/assets/icons/icon_instagram.svg" alt="Instagram" width={24} height={24} />
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
