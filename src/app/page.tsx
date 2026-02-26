
import Image from 'next/image';
import Link from 'next/link';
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
            unoptimized
            className="object-cover opacity-60"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
        </div>
        
        <div className="relative z-10 text-center px-6 flex flex-col items-center animate-fade-in-up">
          <h1 className="text-[6px] mb-12 font-light tracking-[0.8em] uppercase text-white/40">
            Timeless Elegance
          </h1>
          <Button asChild variant="outline" className="rounded-full px-10 h-11 tracking-[0.4em] uppercase text-[7px] bg-transparent border-white/10 hover:bg-white/5 text-white/70 transition-all duration-700">
            <Link href="/collections">Explore</Link>
          </Button>
        </div>
      </section>

      {/* Featured Collections Snippet */}
      <section className="py-40 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-[8px] font-light tracking-[0.5em] uppercase text-muted-foreground/60">The Collections</h2>
            <div className="w-8 h-[1px] bg-primary/20 mt-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            <Link href="/collections" className="group flex flex-col items-center">
              <div className="relative aspect-[4/5] w-full mb-10 overflow-hidden rounded-[2.5rem] bg-card/50">
                <Image
                  src="https://images.unsplash.com/photo-1605100804567-1ffe942b5cd6?q=80&w=1000"
                  alt="Celestial"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="diamond jewelry"
                />
              </div>
              <h3 className="text-[8px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Celestial Radiance</h3>
            </Link>
            <Link href="/collections" className="group flex flex-col items-center">
              <div className="relative aspect-[4/5] w-full mb-10 overflow-hidden rounded-[2.5rem] bg-card/50">
                <Image
                  src="https://images.unsplash.com/photo-1764591576264-ad2e0e4e793c?q=80&w=1000"
                  alt="Verdant"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="emerald jewelry"
                />
              </div>
              <h3 className="text-[8px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Verdant Aura</h3>
            </Link>
            <Link href="/collections" className="group flex flex-col items-center">
              <div className="relative aspect-[4/5] w-full mb-10 overflow-hidden rounded-[2.5rem] bg-card/50">
                <Image
                  src="https://images.unsplash.com/photo-1623057896740-99f8c2f090fc?q=80&w=1000"
                  alt="Roseate"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="rose gold"
                />
              </div>
              <h3 className="text-[8px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Roseate Dreams</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
