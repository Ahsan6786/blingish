import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function CollectionsPage() {
  const collections = [
    {
      id: 'celestial',
      name: 'Celestial Radiance',
      description: 'Handcrafted diamond pieces that capture the ethereal light of the stars. This collection explores the brilliance of high-carat stones set in platinum and white gold.',
      img: PlaceHolderImages.find(img => img.id === 'collection-celestial'),
    },
    {
      id: 'verdant',
      name: 'Verdant Aura',
      description: 'The rich majesty of Zambian emeralds set in timeless artisan gold. Inspired by the deep greens of nature, each piece is a unique tribute to life and growth.',
      img: PlaceHolderImages.find(img => img.id === 'collection-verdant'),
    },
    {
      id: 'roseate',
      name: 'Roseate Dreams',
      description: 'Sophisticated rose gold entwined with vibrant pink sapphires. A collection that celebrates modern romance and the delicate warmth of dawn.',
      img: PlaceHolderImages.find(img => img.id === 'collection-roseate'),
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mb-24 animate-fade-in-up">
          <span className="text-primary text-sm tracking-extreme uppercase mb-4 block">Our Portfolio</span>
          <h1 className="text-5xl md:text-7xl mb-8 leading-tight">Curated <br /> Collections</h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Every collection at Blinkis Atelier is curated around a central theme, exploring specific materials and artistic inspirations that define our signature aesthetic.
          </p>
        </header>

        <div className="flex flex-col space-y-32">
          {collections.map((collection, idx) => (
            <div 
              key={collection.id} 
              className={cn(
                "flex flex-col lg:flex-row gap-16 items-center",
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              )}
            >
              <div className="w-full lg:w-1/2 aspect-[4/5] relative overflow-hidden bg-card">
                {collection.img && (
                  <Image
                    src={collection.img.imageUrl}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-1000 hover:scale-105"
                    data-ai-hint={collection.img.imageHint}
                  />
                )}
              </div>
              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <span className="text-muted-foreground text-[10px] tracking-extreme uppercase mb-4">Collection {idx + 1}</span>
                <h2 className="text-3xl md:text-4xl mb-6">{collection.name}</h2>
                <p className="text-muted-foreground text-lg mb-10 font-light leading-relaxed">
                  {collection.description}
                </p>
                <Link 
                  href={`/collections/${collection.id}`}
                  className="group flex items-center text-primary tracking-luxury uppercase text-sm font-medium"
                >
                  Explore Pieces 
                  <span className="ml-4 w-12 h-[1px] bg-primary group-hover:w-16 transition-all duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
