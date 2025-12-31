'use client';

import { useState, useEffect } from 'react';

const FIRECRACKER_COUNT = 20;

export function Firecrackers() {
  const [firecrackers, setFirecrackers] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    // This check ensures we only run this on the client
    const generateFirecrackers = () => {
      const newFirecrackers = Array.from({ length: FIRECRACKER_COUNT }).map((_, i) => {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`, // Stagger the animations
        };
        const colorStyle: React.CSSProperties = {
            // @ts-ignore
            '--firecracker-color-1': `hsl(${Math.random() * 360}, 100%, 70%)`,
            '--firecracker-color-2': `hsl(${Math.random() * 360}, 100%, 70%)`,
        }

        return (
            <div key={i} className="firecracker-container" style={style}>
                <div className="firecracker" style={colorStyle}></div>
            </div>
        );
      });
      setFirecrackers(newFirecrackers);
    };

    generateFirecrackers();
  }, []);

  return <div className="fixed inset-0 -z-10 h-full w-full">{firecrackers}</div>;
}
