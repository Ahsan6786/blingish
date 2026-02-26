import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles, Gem, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  
  const collections = [
    {
      id: 'celestial',
      name: 'Celestial Radiance',
      description: 'Handcrafted diamond pieces that capture the light of the stars.',
      img: PlaceHolderImages.find(img => img.id === 'collection-celestial'),
      href: '/collections/celestial'
    },
    {
      id: 'verdant',
      name: 'Verdant Aura',
      description: 'The rich majesty of emeralds set in timeless artisan gold.',
      img: PlaceHolderImages.find(img => img.id === 'collection-verdant'),
      href: '/collections/verdant'
    },
    {
      id: 'roseate',
      name: 'Roseate Dreams',
      description: 'Sophisticated rose gold entwined with vibrant pink sapphires.',
      img: PlaceHolderImages.find(img => img.id === 'collection-roseate'),
      href: '/collections/roseate'
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {heroImg && (
          <Image
            src={heroImg.imageUrl}
            alt={heroImg.description}
            fill
            priority
            className="object-cover brightness-[0.4] scale-105"
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center">
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <span className="text-primary text-sm tracking-extreme uppercase mb-4 block">Crafting Eternity</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight">
              Elegance Reimagined <br /> for the Modern Muse
            </h1>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Discover a world where timeless artisan craftsmanship meets contemporary design, creating jewelry that tells your unique story.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button asChild size="lg" className="px-10 h-14 tracking-luxury uppercase">
                <Link href="/collections">Explore Collections</Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="px-10 h-14 tracking-luxury uppercase border-white/20 hover:bg-white/10">
                <Link href="/bespoke">Bespoke Inquiry</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50">
          <span className="text-[10px] tracking-extreme uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-6">Curated Collections</h2>
            <div className="w-12 h-[1px] bg-primary mb-6" />
            <p className="text-muted-foreground max-w-xl">
              Each piece is a testament to our dedication to beauty and precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {collections.map((collection, idx) => (
              <Link 
                key={collection.id} 
                href={collection.href}
                className="group relative flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-card">
                  {collection.img && (
                    <Image
                      src={collection.img.imageUrl}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.85]"
                      data-ai-hint={collection.img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <span className="text-white text-sm tracking-luxury uppercase flex items-center">
                      View Collection <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </div>
                </div>
                <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">{collection.name}</h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {collection.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="py-24 border-y border-white/5 bg-card/30">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center">
            <Gem className="w-8 h-8 text-primary mb-6" />
            <h4 className="text-lg mb-4">Ethical Sourcing</h4>
            <p className="text-muted-foreground text-sm leading-relaxed font-light">
              We ensure every gemstone and material meets the highest standards of conflict-free and sustainable sourcing.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Sparkles className="w-8 h-8 text-primary mb-6" />
            <h4 className="text-lg mb-4">Artisan Mastery</h4>
            <p className="text-muted-foreground text-sm leading-relaxed font-light">
              Our master jewelers bring decades of heritage craftsmanship to every custom design and curated piece.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Clock className="w-8 h-8 text-primary mb-6" />
            <h4 className="text-lg mb-4">Timeless Service</h4>
            <p className="text-muted-foreground text-sm leading-relaxed font-light">
              A lifetime of care and complimentary cleaning for every treasure acquired from the Blinkis Atelier.
            </p>
          </div>
        </div>
      </section>

      {/* Bespoke Call to Action */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-accent/10 pointer-events-none" />
        <div className="container mx-auto px-6 flex flex-col items-center relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl mb-8">Uniquely Yours</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl leading-relaxed font-light">
            Collaborate with our designers to bring your vision to life. From engagement rings to heritage reconstructions, we specialize in the extraordinary.
          </p>
          <Button asChild variant="outline" size="lg" className="h-16 px-12 tracking-extreme uppercase border-primary/50 hover:bg-primary/10 hover:border-primary">
            <Link href="/bespoke">Start Your Bespoke Journey</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
