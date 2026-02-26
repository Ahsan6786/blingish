
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Home() {
  const [videoEnded, setVideoEnded] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  useEffect(() => {
    if (videoEnded) {
      // Staggered entrance for a luxury feel
      const textTimer = setTimeout(() => setShowText(true), 500);
      const buttonTimer = setTimeout(() => setShowButton(true), 1500);
      return () => {
        clearTimeout(textTimer);
        clearTimeout(buttonTimer);
      };
    }
  }, [videoEnded]);

  return (
    <div className="flex flex-col w-full min-h-screen bg-background overflow-hidden">
      <section className="relative h-screen w-full flex flex-col items-center justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            src="/a.mov"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
            className="w-full h-full object-cover brightness-[0.45]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
        </div>
        
        {/* Hero Content - Appearing after video ends */}
        <div className="relative z-10 text-center px-6 flex flex-col items-center">
          {/* Small Heading & Subtext */}
          <div className={cn(
            "transition-all duration-[1500ms] ease-out transform mb-12",
            showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <p className="text-xs md:text-sm mb-6 font-light tracking-[0.6em] uppercase text-white/60">
              Atelier Blingish
            </p>
            <h1 className="text-3xl md:text-6xl font-light tracking-[0.2em] uppercase text-white leading-tight max-w-4xl mx-auto">
              Timeless Elegance
            </h1>
          </div>
          
          {/* Explore Button - Appearing after text */}
          <div className={cn(
            "transition-all duration-[1200ms] ease-out transform",
            showButton ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
          )}>
            <Button asChild className="rounded-full px-10 md:px-14 h-14 tracking-[0.4em] uppercase text-[10px] bg-primary hover:bg-primary/80 text-white transition-all duration-700 border border-white/10 shadow-[0_0_20px_rgba(48,0,31,0.5)]">
              <Link href="/collections">Explore Collection</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className="py-32 bg-background border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
            <Link href="/collections" className="group block text-center max-w-[220px] mx-auto w-full">
              <div className="relative aspect-[4/5] w-full mb-6 overflow-hidden rounded-[2.5rem] bg-card/40 border border-white/5">
                <video
                  src="/2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.5em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Celestial</h3>
            </Link>
            
            <Link href="/collections" className="group block text-center max-w-[220px] mx-auto w-full">
              <div className="relative aspect-[4/5] w-full mb-6 overflow-hidden rounded-[2.5rem] bg-card/40 border border-white/5">
                <img
                  src="https://images.unsplash.com/photo-1764591576264-ad2e0e4e793c?q=80&w=1000"
                  alt="Emerald Masterpieces"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.5em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Verdant</h3>
            </Link>

            <Link href="/collections" className="group block text-center max-w-[220px] mx-auto w-full">
              <div className="relative aspect-[4/5] w-full mb-6 overflow-hidden rounded-[2.5rem] bg-card/40 border border-white/5">
                <img
                  src="https://images.unsplash.com/photo-1623057896740-99f8c2f090fc?q=80&w=1000"
                  alt="Rose Gold Collection"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.5em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Roseate</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
