import Image from 'next/image';
import Link from 'next/link';

export default function CollectionsPage() {
  const pieces = [
    {
      id: '01',
      name: 'Luminous Solitaire',
      collection: 'Celestial Radiance',
      price: 'On Inquiry',
      img: '/1.png',
    },
    {
      id: '02',
      name: 'Gold Sun Pendant Necklace',
      collection: 'Verdant Aura',
      price: 'On Inquiry',
      img: '/2.png',
      imageClass: 'object-top translate-y-2 scale-110', // Adjusted upwards from the previous lower position
    },
    {
      id: '03',
      name: 'Nautilus Pearl Studs',
      collection: 'Roseate Dreams',
      price: 'On Inquiry',
      img: '/3.png',
    },
    {
      id: '04',
      name: 'Veridian Band',
      collection: 'Heritage Series',
      price: 'On Inquiry',
      img: '/4.png',
    }
  ];

  return (
    <div className="pt-48 pb-32 min-h-screen bg-background">
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mb-40 animate-fade-in-up">
          <span className="text-primary text-[9px] tracking-[0.6em] uppercase mb-8 block">The Permanent Collection</span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl mb-10 leading-tight font-light">
            Curated <br /> Masterpieces
          </h1>
          <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xl tracking-wide">
            A selection of our most iconic designs, each piece hand-crafted in our London atelier using the world's finest stones and precious metals.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
          {pieces.map((piece) => (
            <div key={piece.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden bg-card mb-10 rounded-[3rem]">
                <Image
                  src={piece.img}
                  alt={piece.name}
                  fill
                  className={`object-cover transition-transform duration-[2000ms] group-hover:scale-125 ${piece.imageClass || ''}`}
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="absolute top-8 left-8 overflow-hidden">
                  <span className="text-[9px] tracking-widest text-white/40 block transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                    {piece.id}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <span className="text-[9px] tracking-[0.5em] uppercase text-primary/60 mb-4">
                  {piece.collection}
                </span>
                <h2 className="text-xl font-light tracking-[0.3em] uppercase mb-4 transition-colors group-hover:text-primary">
                  {piece.name}
                </h2>
                <p className="text-[10px] tracking-[0.4em] text-muted-foreground font-light mb-8">
                  {piece.price}
                </p>
                <div className="h-[1px] w-12 bg-border group-hover:w-24 group-hover:bg-primary transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>

        <section className="mt-64 pt-32 border-t border-white/5 text-center">
          <p className="text-[9px] tracking-[0.5em] uppercase text-muted-foreground mb-12">
            Looking for something unique?
          </p>
          <Link 
            href="/bespoke"
            className="text-[10px] font-light tracking-[0.4em] uppercase hover:text-primary transition-colors inline-flex items-center group"
          >
            Start a Bespoke Journey
            <span className="ml-6 w-16 h-[1px] bg-white/20 group-hover:w-24 group-hover:bg-primary transition-all duration-700" />
          </Link>
        </section>
      </div>
    </div>
  );
}
