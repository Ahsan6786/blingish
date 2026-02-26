import Image from 'next/image';
import Link from 'next/link';

export default function CollectionsPage() {
  const pieces = [
    {
      id: '03',
      name: 'Nautilus Pearl Studs',
      collection: 'Roseate Dreams',
      price: 'On Inquiry',
      img: '/3.png',
    },
    {
      id: '04',
      name: 'Veridian Emerald Drops',
      collection: 'Verdant Aura',
      price: 'On Inquiry',
      img: '/4.png',
    },
    {
      id: '02',
      name: 'Gold Sun Pendant Necklace',
      collection: 'Verdant Aura',
      price: 'On Inquiry',
      img: '/2.png',
      imageClass: 'object-center scale-100',
    }
  ];

  return (
    <div className="pt-48 pb-32 min-h-screen bg-background">
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mb-24 md:mb-40 animate-fade-in-up">
          <span className="text-primary text-[9px] tracking-[0.6em] uppercase mb-8 block">The Permanent Collection</span>
          <h1 className="text-3xl md:text-5xl lg:text-7xl mb-10 leading-tight font-light">
            Curated <br /> Masterpieces
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm font-light leading-relaxed max-w-xl tracking-wide">
            A selection of our most iconic designs, each piece hand-crafted in our London atelier using the world's finest stones and precious metals.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-12 gap-y-16 md:gap-y-32">
          {pieces.map((piece) => (
            <Link href={`/product/${piece.id}`} key={piece.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden bg-card mb-6 md:mb-10 rounded-[1.5rem] md:rounded-[4rem] border border-white/5 transition-all duration-700 group-hover:border-primary/20">
                <Image
                  src={piece.img}
                  alt={piece.name}
                  fill
                  className={`object-cover transition-transform duration-[2000ms] group-hover:scale-110 ${piece.imageClass || ''}`}
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="absolute top-4 left-4 md:top-8 md:left-8 overflow-hidden">
                  <span className="text-[7px] md:text-[9px] tracking-widest text-white/40 block transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                    {piece.id}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center px-2 md:px-4">
                <span className="text-[7px] md:text-[9px] tracking-[0.4em] md:tracking-[0.5em] uppercase text-primary/60 mb-2 md:mb-4">
                  {piece.collection}
                </span>
                <h2 className="text-[10px] md:text-lg font-light tracking-[0.2em] md:tracking-[0.3em] uppercase mb-2 md:mb-4 transition-colors group-hover:text-primary leading-tight">
                  {piece.name}
                </h2>
                <p className="text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.4em] text-muted-foreground font-light mb-4 md:mb-8">
                  {piece.price}
                </p>
                <div className="h-[1px] w-8 md:w-12 bg-border group-hover:w-16 md:group-hover:w-24 group-hover:bg-primary transition-all duration-700" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
