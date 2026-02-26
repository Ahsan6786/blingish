
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowRight, Instagram } from 'lucide-react';

export default function Home() {
  const [splashFinished, setSplashFinished] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [showText, setShowText] = useState(false);
  const instagramUrl = "https://www.instagram.com/blingish_jewels_?igsh=YXUxNjUyemUxZ2x4";

  const handleVideoEnd = () => {
    setVideoEnded(true);
    window.dispatchEvent(new Event('blingish-video-ended'));
  };

  useEffect(() => {
    const handleSplashFinished = () => setSplashFinished(true);
    window.addEventListener('blingish-splash-finished', handleSplashFinished);
    
    // Safety timeout in case event is missed
    const safetyTimer = setTimeout(() => setSplashFinished(true), 3000);

    return () => {
      window.removeEventListener('blingish-splash-finished', handleSplashFinished);
      clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    if (splashFinished && !videoEnded) {
      // Small backup timer to ensure text shows if video metadata fails
      const backupTimer = setTimeout(() => {
        if (!videoEnded) handleVideoEnd();
      }, 10000);
      return () => clearTimeout(backupTimer);
    }
    
    if (videoEnded) {
      const textTimer = setTimeout(() => setShowText(true), 300);
      return () => clearTimeout(textTimer);
    }
  }, [videoEnded, splashFinished]);

  return (
    <div className="flex flex-col w-full min-h-screen bg-background overflow-hidden relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[180px] rounded-full mix-blend-screen -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/3 blur-[150px] rounded-full mix-blend-screen translate-y-1/4 -translate-x-1/4" />
      </div>

      <section className="relative h-screen w-full flex flex-col items-center justify-center z-10">
        <div className="absolute inset-0 z-0">
          {splashFinished && (
            <video
              src="/a.mov"
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover brightness-[0.4] animate-in fade-in duration-1000"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
        </div>
        
        <div className="relative z-10 text-center px-6 flex flex-col items-center">
          <div className={cn(
            "transition-all duration-[2000ms] ease-out transform",
            showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}>
            <p className="text-[10px] md:text-xs mb-4 font-light tracking-[0.8em] uppercase text-primary animate-pulse">
              Blingish Jewels
            </p>
            <h1 className="text-4xl md:text-7xl font-light tracking-extreme uppercase text-white leading-tight max-w-5xl mx-auto">
              Elegance <br className="md:hidden" /> Meets <br className="hidden md:block" /> Everyday Shine
            </h1>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      <section className="py-24 bg-background/50 backdrop-blur-sm flex flex-col items-center justify-center border-b border-white/5 relative z-10">
        <div className="container mx-auto px-6 text-center animate-fade-in-up">
          <p className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-12">Curated Masterpieces</p>
          <div className="flex flex-col items-center gap-8">
            <Button asChild className="rounded-full px-8 h-12 tracking-extreme uppercase text-[9px] bg-primary hover:bg-primary/90 transition-all duration-700 border border-white/10">
              <Link href="/collections">
                Explore the Collection <ArrowRight className="ml-3 w-3 h-3" />
              </Link>
            </Button>
            <Link 
              href={instagramUrl} 
              target="_blank"
              className="flex items-center gap-2 text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" /> Follow @blingish_jewels_
            </Link>
          </div>
        </div>
      </section>

      <section className="py-32 md:py-64 bg-transparent relative overflow-hidden z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            <div className="order-2 lg:order-1 space-y-10">
              <div className="space-y-4 animate-fade-in-up">
                <span className="text-primary text-[10px] tracking-extreme uppercase block">The Heritage</span>
                <h2 className="text-3xl md:text-6xl font-light tracking-luxury leading-tight">
                  Bihar's Soul, <br /> London's Heart
                </h2>
              </div>
              
              <div className="space-y-6 text-muted-foreground font-light leading-relaxed tracking-wide text-lg animate-fade-in-up stagger-1">
                <p>
                  From the ancient temple hearths of Pataliputra to the refinement of Mayfair. We bridge worlds through the <span className="text-white italic">Karigar's</span> ancient soul.
                </p>
                <p className="text-sm border-l border-primary/30 pl-6 py-2 italic text-white/60">
                  "Every piece is a dialogue between an ancient past and a timeless future."
                </p>
              </div>

              <div className="pt-8 animate-fade-in-up stagger-2">
                <Link 
                  href="/about" 
                  className="group inline-flex items-center text-[10px] tracking-extreme uppercase text-white hover:text-primary transition-colors"
                >
                  Our Provenance
                  <span className="ml-6 w-12 h-[1px] bg-white/20 group-hover:w-24 group-hover:bg-primary transition-all duration-700" />
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative group lg:mt-24">
              <div className="relative aspect-square md:aspect-square lg:aspect-[3/4] rounded-[2rem] md:rounded-[5rem] overflow-hidden bg-card/40 border border-white/5 shadow-2xl animate-reveal max-w-[280px] md:max-w-md mx-auto lg:max-w-none">
                <Image 
                  src="/bihar.jpeg" 
                  alt="The Artisan at Work" 
                  fill 
                  className="object-cover brightness-75 group-hover:scale-110 transition-transform duration-[4000ms] ease-out"
                  data-ai-hint="jewelry artisan"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
              </div>
              
              <div className="absolute -bottom-10 -left-10 bg-card/60 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] max-w-[240px] hidden md:block animate-float">
                <p className="text-[9px] tracking-extreme uppercase text-primary mb-2"> बिहार / Bihar</p>
                <p className="text-xs font-light text-white/80 leading-relaxed italic">The rhythm of the Ganges translated into intricate gold filigree.</p>
              </div>
            </div>

          </div>
        </div>
        
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      </section>

      <section className="pb-40 text-center relative z-10">
         <div className="container mx-auto px-6">
            <div className="h-[1px] w-32 bg-primary/20 mx-auto mb-16" />
            <p className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-12">Experience the Radiance</p>
            <h2 className="text-2xl md:text-5xl font-light tracking-luxury mb-16">
              Discover Your Signature Piece
            </h2>
            <Button asChild className="rounded-full px-10 h-14 tracking-extreme uppercase text-[10px] bg-primary hover:bg-primary/90 transition-all duration-700 border border-white/10">
              <Link href="/collections">
                Explore the Collection <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
            </Button>
         </div>
      </section>
    </div>
  );
}
