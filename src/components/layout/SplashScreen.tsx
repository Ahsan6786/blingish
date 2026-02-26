
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Show splash for 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Notify the app that the splash sequence has finished
      window.dispatchEvent(new Event('blingish-splash-finished'));
      
      // Wait for fade-out animation to complete before removing from DOM
      const removeTimer = setTimeout(() => setShouldRender(false), 1000);
      return () => clearTimeout(removeTimer);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!shouldRender) return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-all duration-1000 ease-in-out",
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-110 pointer-events-none"
      )}
    >
      <div className="relative w-32 h-32 mb-8 animate-in fade-in zoom-in duration-1000">
        <Image 
          src="/logo.png" 
          alt="Blingish Jewels Logo" 
          fill 
          className="object-contain"
          priority
        />
      </div>
      
      <div className="flex flex-col items-center space-y-2 animate-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-both">
        <h1 className="text-4xl md:text-5xl font-headline tracking-[0.5em] uppercase text-primary leading-none">
          Blingish
        </h1>
        <span className="text-[10px] tracking-[0.8em] uppercase font-light text-muted-foreground/60">
          Jewels
        </span>
      </div>

      {/* Decorative line */}
      <div className="mt-12 w-24 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-in zoom-in duration-1000 delay-700 fill-mode-both" />
    </div>
  );
}
