"use client";

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, ArrowLeft, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const PRODUCTS: Record<string, any> = {
  '03': {
    id: '03',
    name: 'Nautilus Pearl Studs',
    collection: 'Roseate Dreams',
    price: 'On Inquiry',
    images: ['/3.png', '/3.1.png'],
    description: 'A masterwork of organic form and celestial luster, the Nautilus Pearl Studs feature hand-selected Australian South Sea pearls, suspended in a delicate 18k rose gold spiral that mirrors the perfect proportions of the golden ratio found in nature.',
    story: 'Inspired by the quiet majesty of the deep ocean, the Nautilus collection was conceived during a summer retreat on the Amalfi Coast. Our lead designer sought to capture the mathematical perfection of the nautilus shell, translated into a wearable piece of art that bridges the gap between the natural world and modern luxury.',
    specs: [
      { label: 'Metal', value: '18k Rose Gold' },
      { label: 'Stone', value: 'South Sea Pearl (12mm)' },
      { label: 'Origin', value: 'London Atelier' },
      { label: 'Closure', value: 'Butterfly Back' }
    ]
  },
  '04': {
    id: '04',
    name: 'Veridian Emerald Drops',
    collection: 'Verdant Aura',
    price: 'On Inquiry',
    images: ['/4.png'],
    description: 'A breathtaking expression of natural beauty, these drops feature vibrant emeralds cradled in 18k yellow gold, designed to catch the light with every movement. The deep green of the stones symbolizes growth and eternal elegance.',
    story: 'The Veridian collection is a tribute to the lush landscapes of Bihar, where the verdant greens of the riverside meet the ancient filigree artistry of the Karigars. Each stone is ethically sourced and hand-set to preserve its individual character.',
    specs: [
      { label: 'Metal', value: '18k Yellow Gold' },
      { label: 'Stone', value: 'Zambian Emerald' },
      { label: 'Origin', value: 'London Atelier' },
      { label: 'Type', value: 'Drop Earring' }
    ]
  },
  '02': {
    id: '02',
    name: 'Gold Sun Pendant Necklace',
    collection: 'Verdant Aura',
    price: 'On Inquiry',
    images: ['/2.png'],
    description: 'Capturing the radiant energy of the solstice, this pendant is hand-carved in solid yellow gold, featuring a central brilliant-cut diamond that serves as the heart of its celestial design.',
    story: 'The Gold Sun Pendant belongs to our Verdant Aura series, celebrating the life-giving warmth of the sun and its historical significance in ancient jewelry craft.',
    specs: [
      { label: 'Metal', value: '18k Yellow Gold' },
      { label: 'Stone', value: 'Brilliant Diamond' },
      { label: 'Length', value: '18 inches' }
    ]
  }
};

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS[id as string] || PRODUCTS['03'];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { toast } = useToast();

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem('blingish-cart') || '[]');
    const isAlreadyInCart = existingCart.some((item: any) => item.id === product.id);

    if (!isAlreadyInCart) {
      const cartItem = {
        ...product,
        img: product.images[0],
        quantity: 1
      };
      const newCart = [...existingCart, cartItem];
      localStorage.setItem('blingish-cart', JSON.stringify(newCart));
      toast({
        title: "Added to Collection",
        description: `${product.name} has been added to your selection.`,
      });
    } else {
      toast({
        title: "Already in Collection",
        description: `${product.name} is already in your cart.`,
      });
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-6">
        <Link href="/collections" className="inline-flex items-center text-[9px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-3 h-3 mr-4 transition-transform group-hover:-translate-x-1" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <div className="space-y-8 animate-fade-in-up">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-card/40 border border-white/5">
              <Image
                src={product.images[currentImageIndex]}
                alt={product.name}
                fill
                className={cn(
                  "transition-all duration-1000",
                  product.images[currentImageIndex].includes('3.1') 
                    ? "object-contain p-12 scale-95" 
                    : "object-cover"
                )}
              />
              
              {product.images.length > 1 && (
                <div className="absolute inset-0 flex items-center justify-between p-6 opacity-0 hover:opacity-100 transition-opacity duration-500">
                  <button onClick={prevImage} className="p-4 bg-background/20 backdrop-blur-md rounded-full border border-white/10 hover:bg-primary/40 transition-all">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={nextImage} className="p-4 bg-background/20 backdrop-blur-md rounded-full border border-white/10 hover:bg-primary/40 transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
                {product.images.map((_, i: number) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentImageIndex(i)}
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-all duration-500",
                      i === currentImageIndex ? "bg-primary w-6" : "bg-white/20"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img: string, i: number) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentImageIndex(i)}
                  className={cn(
                    "relative aspect-square rounded-2xl overflow-hidden border transition-all duration-500",
                    i === currentImageIndex ? "border-primary" : "border-white/5 hover:border-white/20"
                  )}
                >
                  <Image src={img} alt={`${product.name} thumb ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col animate-fade-in-up [animation-delay:200ms]">
            <span className="text-primary text-[10px] tracking-extreme uppercase mb-6 block">
              {product.collection}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-luxury uppercase mb-8 leading-tight">
              {product.name}
            </h1>
            <p className="text-xl font-light tracking-widest text-muted-foreground mb-12">
              {product.price}
            </p>

            <div className="space-y-12 mb-16">
              <div>
                <h3 className="text-[10px] tracking-extreme uppercase text-white/40 mb-4 font-bold">The Essence</h3>
                <p className="text-muted-foreground font-light leading-relaxed tracking-wide">
                  {product.description}
                </p>
              </div>

              <div>
                <h3 className="text-[10px] tracking-extreme uppercase text-white/40 mb-4 font-bold">The Provenance</h3>
                <p className="text-muted-foreground font-light leading-relaxed tracking-wide italic italic-serif">
                  "{product.story}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-16 pt-12 border-t border-white/5">
              {product.specs.map((spec: any, i: number) => (
                <div key={i}>
                  <h4 className="text-[9px] tracking-extreme uppercase text-white/30 mb-1">{spec.label}</h4>
                  <p className="text-xs tracking-luxury uppercase font-light">{spec.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <Button 
                onClick={handleAddToCart}
                className="flex-1 h-16 tracking-extreme uppercase text-[10px] rounded-full bg-primary hover:bg-primary/80 transition-all duration-700"
              >
                Add to Collection <ShoppingBag className="ml-3 w-4 h-4" />
              </Button>
              <Button variant="outline" className="h-16 px-8 rounded-full border-white/10 hover:bg-white/5">
                <Heart className="w-5 h-5 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
