
'use client';

import { useState, useEffect } from 'react';

const STAR_COUNT = 100;

export function TwinklingStars() {
  const [stars, setStars] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    // This check ensures we only run this on the client
    const generateStars = () => {
      const newStars = Array.from({ length: STAR_COUNT }).map((_, i) => {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 9}s`,
          transform: `scale(${Math.random() * (1 - 0.5) + 0.5})`,
        };
        const sizeClass = `s${Math.ceil(Math.random() * 3)}`;
        return <div key={i} className={`star ${sizeClass}`} style={style} />;
      });
      setStars(newStars);
    };

    generateStars();
  }, []);

  return <div className="fixed inset-0 -z-10 h-full w-full">{stars}</div>;
}
