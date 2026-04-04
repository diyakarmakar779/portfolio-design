'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handlePointer = () => setIsPointer(true);
    const handleDefault = () => setIsPointer(false);

    document.addEventListener('mousemove', moveCursor);

    // detect clickable elements
    const interactive = document.querySelectorAll('a, button');

    interactive.forEach((el) => {
      el.addEventListener('mouseenter', handlePointer);
      el.addEventListener('mouseleave', handleDefault);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', handlePointer);
        el.removeEventListener('mouseleave', handleDefault);
      });
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
        mass: 0.5,
      }}
    >
      <div
        className={`w-8 h-8 rounded-full border transition-all duration-200 ${
          isPointer
            ? 'border-white scale-125'
            : 'border-white/50 scale-100'
        }`}
      />
    </motion.div>
  );
}
