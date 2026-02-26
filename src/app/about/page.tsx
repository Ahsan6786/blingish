import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Anchor, Instagram, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  const instagramUrl = "https://www.instagram.com/blingish_jewels_?igsh=YXUxNjUyemUxZ2x4";

  return (
    <div className="pt-48 pb-32 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        <Link href="/" className="inline-flex items-center text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-3 h-3 mr-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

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

        <div className="max-w-3xl mx-auto space-y-32 mb-48">
          <div className="space-y-10 text-center animate-fade-in-up">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-primary">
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

          <div className="h-[1px] w-24 bg-white/5 mx-auto" />

          <div className="space-y-10 text-center animate-fade-in-up stagger-1">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-4 text-primary">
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

        <section className="text-center animate-fade-in-up">
          <p className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-8">Connect with our Atelier</p>
          <div className="flex flex-col items-center justify-center gap-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button asChild className="rounded-full px-10 h-14 tracking-extreme uppercase text-[10px] bg-primary hover:bg-primary/90 transition-all duration-700 border border-white/10">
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
            <Link 
              href={instagramUrl} 
              target="_blank"
              className="flex items-center gap-2 text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" /> Join our journal @blingish_jewels_
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
