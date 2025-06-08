import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/Navbar';
import { GridOverlay } from '@/components/layout/GridOverlay';
import { LoadingAnimation } from '@/components/ui/LoadingAnimation';

const alexandra = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-alexandra',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body className={`${alexandra.variable} font-sans antialiased bg-background relative`}>
        <LoadingAnimation />
        
        {/* Background Grid */}
        <div 
          className="fixed inset-0 w-full h-full pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            zIndex: -1
          }}
        />
        
        <Navbar />
        {children}
        <Toaster />
        <GridOverlay />
      </body>
    </html>
  );
}
