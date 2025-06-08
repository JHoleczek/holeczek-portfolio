import { useState, useEffect } from 'react';

export function useBorderToggle() {
  const [showBorders, setShowBorders] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Toggle borders with Ctrl/Cmd + Shift + B
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'B') {
        e.preventDefault();
        setShowBorders(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const getBorderClass = (baseClass: string) => {
    return showBorders ? baseClass : '';
  };

  return { showBorders, getBorderClass };
}
