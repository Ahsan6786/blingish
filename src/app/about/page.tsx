
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, MapPin, Anchor } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-48 pb-32 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <header className="max-w-4xl mx-auto text-center mb-32 animate-fade-in-up">
          <div className="relative w-32 h-32 mx-auto mb-12">
            <Image 
              src="/logo.png" 
              alt="Blingish Jewels Logo" 
              fill 
              className="object-contain"
            />
          </div>
          <span className="text-primary text-[10px] tracking-extreme uppercase mb-6 block">Our Provenance</span>
          <h1 className="text-4xl md:text-7xl font-light tracking-luxury leading-tight mb-8">
            The Soul <br /> Behind the Sparkle
          </h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Blingish Jewels is a dialogue between the ancestral hearths of Bihar and the avant-garde elegance of London's Mayfair.
          </p>
        </header>

        {/* Narrative Section - The Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <div className="space-y-10 animate-fade-in-up">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-primary">
                <Sparkles className="w-5 h-5" />
                <span className="text-[10px] tracking-extreme uppercase">The Karigar's Legacy</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-light tracking-luxury">Born in Bihar</h2>
            </div>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed text-lg">
              <p>
                Our story begins in the ancient heart of India, along the banks of the Ganges. Here, the <span className="text-white italic">Karigars</span>—master artisans—have spent centuries perfecting the art of gold filigree and gemstone setting.
              </p>
              <p>
                This isn't just craftsmanship; it's a spiritual inheritance. Every hammer strike carries the rhythm of a thousand years of tradition, translated into delicate patterns that dance with light.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/bihar-craft/800/1000" 
              alt="Artisan at work in Bihar" 
              fill 
              className="object-cover brightness-75 hover:scale-105 transition-transform duration-[4000ms]"
              data-ai-hint="jewelry artisan"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <span className="text-[10px] tracking-widest text-white/40 uppercase">Pataliputra Traditions</span>
            </div>
          </div>
        </div>

        {/* Narrative Section - The London Chapter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <div className="relative order-2 lg:order-1 aspect-[4/5] rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/london-atelier/800/1000" 
              alt="London Atelier" 
              fill 
              className="object-cover brightness-75 hover:scale-105 transition-transform duration-[4000ms]"
              data-ai-hint="luxury office"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <span className="text-[10px] tracking-widest text-white/40 uppercase">Mayfair, London</span>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-10 animate-fade-in-up stagger-1">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-primary">
                <Anchor className="w-5 h-5" />
                <span className="text-[10px] tracking-extreme uppercase">Modern Refinement</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-light tracking-luxury">Refined in London</h2>
            </div>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed text-lg">
              <p>
                In 2012, Blingish Jewels found its home in London. Here, the ancient soul of our craft met the discerning eye of the global connoisseur. 
              </p>
              <p>
                We bridge the gap between "high jewelry" and "everyday elegance." Our pieces are designed for the modern individual who seeks meaning in their adornment—someone who values the story as much as the stone.
              </p>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <section className="py-24 border-y border-white/5 text-center mb-48">
          <h3 className="text-[10px] tracking-extreme uppercase text-primary mb-12">Our Philosophy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="text-xl font-light tracking-luxury uppercase">Authenticity</h4>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">Sourcing ethically, crafting honestly, and honoring the hands that build our dreams.</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-light tracking-luxury uppercase">Timelessness</h4>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">Designing pieces that transcend trends, meant to be passed down through generations.</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-light tracking-luxury uppercase">Radiance</h4>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">Believing that everyone deserves to shine with the quiet confidence of quality.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center animate-fade-in-up">
          <p className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-8">Ready to find your piece?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild className="rounded-full px-10 h-14 tracking-extreme uppercase text-[10px] bg-[#30001F] hover:bg-white hover:text-black transition-all duration-700 border border-white/10 shadow-[0_0_40px_rgba(48,0,31,0.4)]">
              <Link href="/collections">
                Explore the Collection <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-10 h-14 tracking-extreme uppercase text-[10px] border-white/10 hover:bg-white/5 transition-all duration-700">
              <Link href="/contact">
                Contact Concierge
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
