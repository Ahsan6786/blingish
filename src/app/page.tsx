
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/cover.png"
            alt="Blinkis Atelier Hero"
            fill
            priority
            className="object-cover opacity-70"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 flex flex-col items-center animate-fade-in-up">
          <h1 className="text-[10px] md:text-[11px] mb-12 font-light tracking-[0.6em] uppercase text-white/80">
            Timeless Elegance
          </h1>
          <Button asChild variant="outline" className="rounded-full px-10 h-12 tracking-[0.3em] uppercase text-[9px] bg-transparent border-white/20 hover:bg-white/10 text-white/90 transition-all duration-500">
            <Link href="/collections">Explore</Link>
          </Button>
        </div>
      </section>

      {/* Featured Collections Snippet */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-[10px] font-light tracking-[0.4em] uppercase text-muted-foreground">The Collections</h2>
            <div className="w-12 h-[1px] bg-primary/20 mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <Link href="/collections" className="group flex flex-col">
              <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[2rem] bg-card">
                <Image
                  src="https://images.unsplash.com/photo-1605100804567-1ffe942b5cd6?q=80&w=1000"
                  alt="Celestial"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-90"
                  data-ai-hint="diamond jewelry"
                />
              </div>
              <h3 className="text-[10px] tracking-[0.3em] uppercase font-light">Celestial Radiance</h3>
            </Link>
            <Link href="/collections" className="group flex flex-col">
              <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[2rem] bg-card">
                <Image
                  src="https://images.unsplash.com/photo-1764591576264-ad2e0e4e793c?q=80&w=1000"
                  alt="Verdant"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-90"
                  data-ai-hint="emerald jewelry"
                />
              </div>
              <h3 className="text-[10px] tracking-[0.3em] uppercase font-light">Verdant Aura</h3>
            </Link>
            <Link href="/collections" className="group flex flex-col">
              <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[2rem] bg-card">
                <Image
                  src="https://images.unsplash.com/photo-1623057896740-99f8c2f090fc?q=80&w=1000"
                  alt="Roseate"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-90"
                  data-ai-hint="rose gold"
                />
              </div>
              <h3 className="text-[10px] tracking-[0.3em] uppercase font-light">Roseate Dreams</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
