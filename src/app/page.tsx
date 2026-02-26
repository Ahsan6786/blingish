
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
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {heroImg && (
          <Image
            src={heroImg.imageUrl}
            alt={heroImg.description}
            fill
            priority
            className="object-cover opacity-60"
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-xl md:text-2xl lg:text-3xl mb-8 font-light tracking-extreme uppercase text-white/90">
              Timeless Elegance
            </h1>
            <Button asChild variant="outline" size="sm" className="px-8 h-10 tracking-luxury uppercase rounded-full border-white/20 hover:bg-white/10 text-white/80 text-[10px]">
              <Link href="/collections">View Collections</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-xl mb-6 font-light tracking-luxury uppercase">Curated Collections</h2>
            <div className="w-8 h-[1px] bg-primary/50 mb-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {collections.map((collection) => (
              <Link 
                key={collection.id} 
                href={collection.href}
                className="group relative flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-card rounded-2xl">
                  {collection.img && (
                    <Image
                      src={collection.img.imageUrl}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.85]"
                      data-ai-hint={collection.img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <span className="text-white text-[10px] tracking-luxury uppercase flex items-center">
                      Explore <ArrowRight className="ml-2 w-3 h-3" />
                    </span>
                  </div>
                </div>
                <h3 className="text-sm mb-2 group-hover:text-primary transition-colors font-light tracking-luxury uppercase">{collection.name}</h3>
                <p className="text-muted-foreground text-[10px] font-light leading-relaxed uppercase tracking-wider">
                  {collection.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="py-24 border-y border-white/5 bg-card/10">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center">
            <Gem className="w-5 h-5 text-primary/60 mb-6" />
            <h4 className="text-[10px] mb-4 tracking-luxury uppercase">Ethical Sourcing</h4>
            <p className="text-muted-foreground text-[10px] leading-relaxed font-light uppercase tracking-wide">
              Conflict-free and sustainable sourcing for every masterpiece.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Sparkles className="w-5 h-5 text-primary/60 mb-6" />
            <h4 className="text-[10px] mb-4 tracking-luxury uppercase">Artisan Mastery</h4>
            <p className="text-muted-foreground text-[10px] leading-relaxed font-light uppercase tracking-wide">
              Heritage craftsmanship brought to modern design.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Clock className="w-5 h-5 text-primary/60 mb-6" />
            <h4 className="text-[10px] mb-4 tracking-luxury uppercase">Timeless Service</h4>
            <p className="text-muted-foreground text-[10px] leading-relaxed font-light uppercase tracking-wide">
              Lifetime care for your Blinkis treasures.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
