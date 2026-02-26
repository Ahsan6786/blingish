import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Hero Section - Video Background */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Video Background Container */}
        <div className="absolute inset-0 z-0">
          <video
            src="/a.mov"
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        </div>
        
        {/* Content Over Video */}
        <div className="relative z-10 text-center px-6 flex flex-col items-center animate-fade-in-up">
          <span className="text-[8px] md:text-[9px] mb-3 font-light tracking-[0.6em] uppercase text-white/40">
            Atelier Blingish
          </span>
          <h1 className="text-[11px] md:text-[13px] mb-12 font-light tracking-[0.8em] uppercase text-white/80">
            Timeless Elegance
          </h1>
          
          <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-8">
            <Button asChild className="rounded-full px-12 h-12 tracking-[0.3em] uppercase text-[9px] bg-primary hover:bg-primary/90 text-white transition-all duration-500 border-none">
              <Link href="/collections">Explore Collection</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-12 h-12 tracking-[0.3em] uppercase text-[9px] bg-background/20 backdrop-blur-sm border-white/10 hover:bg-white/5 text-white/60 transition-all duration-500">
              <Link href="/bespoke">Bespoke Inquiry</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Ultra Minimalist Featured Section */}
      <section className="py-32 bg-background border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
            <Link href="/collections" className="group block text-center">
              <div className="relative aspect-[4/5] w-full mb-8 overflow-hidden rounded-[3rem] bg-card/40">
                <img
                  src="https://images.unsplash.com/photo-1605100804567-1ffe942b5cd6?q=80&w=1000"
                  alt="Fine Diamonds"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="diamond jewelry"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Celestial</h3>
            </Link>
            <Link href="/collections" className="group block text-center">
              <div className="relative aspect-[4/5] w-full mb-8 overflow-hidden rounded-[3rem] bg-card/40">
                <img
                  src="https://images.unsplash.com/photo-1764591576264-ad2e0e4e793c?q=80&w=1000"
                  alt="Emerald Masterpieces"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="emerald jewelry"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Verdant</h3>
            </Link>
            <Link href="/collections" className="group block text-center">
              <div className="relative aspect-[4/5] w-full mb-8 overflow-hidden rounded-[3rem] bg-card/40">
                <img
                  src="https://images.unsplash.com/photo-1623057896740-99f8c2f090fc?q=80&w=1000"
                  alt="Rose Gold Collection"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75"
                  data-ai-hint="rose gold"
                />
              </div>
              <h3 className="text-[9px] tracking-[0.4em] uppercase font-light text-muted-foreground group-hover:text-primary transition-colors">Roseate</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
