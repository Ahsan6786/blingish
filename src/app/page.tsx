
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [videoEnded, setVideoEnded] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  useEffect(() => {
    if (videoEnded) {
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
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center">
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
        
        <div className="relative z-10 text-center px-6 flex flex-col items-center">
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

      {/* Why Blingish? - Heritage Story Section */}
      <section className="py-32 md:py-48 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            <div className="order-2 lg:order-1 space-y-12 animate-fade-in-up">
              <div className="space-y-4">
                <span className="text-primary text-[10px] tracking-extreme uppercase block">The Origin</span>
                <h2 className="text-3xl md:text-5xl font-light tracking-luxury leading-tight">
                  The Soul of the Craft
                </h2>
              </div>
              
              <div className="space-y-8 text-muted-foreground font-light leading-relaxed tracking-wide text-lg">
                <p>
                  Our journey did not begin in the polished salons of Bond Street, but in the sun-drenched, dusty workshops of Bihar. In the ancient heart of Pataliputra, where gold has been forged in temple hearths for generations, we discovered the true meaning of jewelry.
                </p>
                <p>
                  It wasn't about the carats, but the <span className="text-white italic">Karigar's</span> soul. We watched artisans translate the rhythm of the Ganges into intricate gold filigree, their hands possessing a patience that only a thousand-year heritage can bestow.
                </p>
                <p>
                  Blingish Atelier was born to bridge these two worlds. We bring the raw, honest artistry of Bihar—the soil, the heritage, the "Mitti"—and refine it with the precision of London craftsmanship. Every piece is a dialogue between an ancient past and a timeless future.
                </p>
              </div>

              <div className="pt-8">
                <Link 
                  href="/about" 
                  className="group inline-flex items-center text-[10px] tracking-extreme uppercase text-white hover:text-primary transition-colors"
                >
                  Discover Our Story
                  <span className="ml-6 w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-primary transition-all duration-700" />
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative aspect-[4/5] md:aspect-square lg:aspect-[3/4] rounded-[4rem] overflow-hidden bg-card/40 border border-white/5 shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1626784213176-7080241e63a1?q=80&w=1000" 
                alt="The Artisan at Work" 
                fill 
                className="object-cover brightness-75 hover:scale-105 transition-transform duration-[3000ms]"
                data-ai-hint="jewelry artisan"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-12 left-12 right-12">
                <p className="text-[10px] tracking-extreme uppercase text-white/40 mb-2">Atelier Spotlight</p>
                <p className="text-sm font-light italic text-white/70">"A piece of jewelry is only as precious as the hands that shaped it."</p>
              </div>
            </div>

          </div>
        </div>
        
        {/* Subtle Decorative Elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      </section>
    </div>
  );
}
