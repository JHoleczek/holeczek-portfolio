"use client";

import { useState, useEffect } from 'react';

export function GridOverlay() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Toggle grid with Ctrl/Cmd + G
      if ((e.metaKey || e.ctrlKey) && e.key === 'g') {
        e.preventDefault();
        setIsVisible(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div className="container mx-auto px-4 h-full">
        <div className="grid grid-cols-6 gap-4 h-full">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-600 font-bold text-sm"
            >
              <span className="bg-red-500/80 text-white px-2 py-1 rounded text-xs">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Info panel */}
      <div className="fixed top-4 right-4 bg-black/80 text-white px-3 py-2 rounded text-xs">
        Grid Overlay Active (Ctrl/Cmd + G to toggle)
      </div>
    </div>
  );
}
