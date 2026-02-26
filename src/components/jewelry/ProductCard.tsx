"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  imageHint: string;
  collection: string;
}

export default function ProductCard({ id, name, price, imageUrl, imageHint, collection }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('blinkis-wishlist') || '[]');
    setIsWishlisted(wishlist.includes(id));
  }, [id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    let wishlist = JSON.parse(localStorage.getItem('blinkis-wishlist') || '[]');
    if (isWishlisted) {
      wishlist = wishlist.filter((item: string) => item !== id);
      toast({
        title: "Removed from Wishlist",
        description: `${name} has been removed from your favorites.`,
      });
    } else {
      wishlist.push(id);
      toast({
        title: "Added to Wishlist",
        description: `${name} has been saved to your private collection.`,
      });
    }
    localStorage.setItem('blinkis-wishlist', JSON.stringify(wishlist));
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="group relative flex flex-col bg-card/40 border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden">
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            data-ai-hint={imageHint}
          />
          <button 
            onClick={toggleWishlist}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 backdrop-blur-sm border border-white/10 hover:bg-black/40 transition-all duration-300 group/btn"
          >
            <Heart 
              className={cn(
                "w-5 h-5 transition-colors", 
                isWishlisted ? "fill-primary text-primary" : "text-white group-hover/btn:text-primary"
              )} 
            />
          </button>
        </div>
        <div className="p-6 flex flex-col items-center text-center">
          <span className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-2">{collection}</span>
          <h3 className="text-lg font-medium mb-2 tracking-luxury uppercase line-clamp-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-primary font-light tracking-luxury">{price}</p>
        </div>
      </Link>
    </div>
  );
}
