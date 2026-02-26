
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CollectionsPage() {
  const pieces = [
    {
      id: '01',
      name: 'Luminous Solitaire',
      collection: 'Celestial Radiance',
      img: PlaceHolderImages.find(img => img.id === 'jewelry-1'),
    },
    {
      id: '02',
      name: 'Ethereal Pendant',
      collection: 'Verdant Aura',
      img: PlaceHolderImages.find(img => img.id === 'jewelry-2'),
    },
    {
      id: '03',
      name: 'Auric Drops',
      collection: 'Roseate Dreams',
      img: PlaceHolderImages.find(img => img.id === 'jewelry-3'),
    },
    {
      id: '04',
      name: 'Veridian Band',
      collection: 'Heritage Series',
      img: PlaceHolderImages.find(img => img.id === 'jewelry-4'),
    }
  ];

  return (
    <div className="pt-40 pb-32 min-h-screen bg-background">
      <div className="container mx-auto px-6">
        <header className="max-w-2xl mb-32 animate-fade-in-up">
          <span className="text-primary text-[10px] tracking-[0.5em] uppercase mb-6 block">The Permanent Collection</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight font-light">
            Curated <br /> Masterpieces
          </h1>
          <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-lg tracking-wide">
            A selection of our most iconic designs, each piece hand-crafted in our London atelier using the world's finest stones and precious metals.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {pieces.map((piece, idx) => (
            <div key={piece.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden bg-card mb-8">
                {piece.img && (
                  <Image
                    src={piece.img.imageUrl}
                    alt={piece.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    data-ai-hint={piece.img.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute top-6 left-6 overflow-hidden">
                  <span className="text-[10px] tracking-widest text-white/40 block transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    {piece.id}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <span className="text-[9px] tracking-[0.4em] uppercase text-primary/60 mb-3">
                  {piece.collection}
                </span>
                <h2 className="text-lg font-light tracking-luxury uppercase mb-4 transition-colors group-hover:text-primary">
                  {piece.name}
                </h2>
                <div className="h-[1px] w-8 bg-border group-hover:w-16 group-hover:bg-primary transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

        <section className="mt-48 pt-32 border-t border-white/5 text-center">
          <p className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-12">
            Looking for something unique?
          </p>
          <Link 
            href="/bespoke"
            className="text-sm font-light tracking-luxury uppercase hover:text-primary transition-colors inline-flex items-center group"
          >
            Start a Bespoke Journey
            <span className="ml-4 w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-primary transition-all duration-500" />
          </Link>
        </section>
      </div>
    </div>
  );
}
