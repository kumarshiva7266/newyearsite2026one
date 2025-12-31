'use client';

import { useEffect, useRef } from 'react';

export function NewYearAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          // Autoplay was prevented.
          console.log('Audio autoplay was prevented. User interaction is required.');
        });
      }
    };
    
    // Attempt to play on mount
    playAudio();

    // Add a listener for user interaction to play audio if autoplay fails
    document.addEventListener('click', playAudio, { once: true });

    return () => {
      document.removeEventListener('click', playAudio);
    };
  }, []);

  return (
    <audio ref={audioRef} loop>
      <source src="/auld-lang-syne.mp3" type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
  );
}
