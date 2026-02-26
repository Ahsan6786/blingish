
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  imageHint: string;
  collection: string;
}

export default function ProductCard({ id, name, price, imageUrl, imageHint, collection }: ProductCardProps) {
  return (
    <div className="group relative flex flex-col bg-card/20 border border-white/5 hover:border-white/10 transition-all duration-700 overflow-hidden">
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            data-ai-hint={imageHint}
          />
        </div>
        <div className="p-8 flex flex-col items-center text-center">
          <span className="text-[9px] tracking-extreme uppercase text-muted-foreground mb-3">{collection}</span>
          <h3 className="text-sm font-light mb-2 tracking-luxury uppercase line-clamp-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-primary/80 text-[10px] font-light tracking-extreme uppercase">{price}</p>
        </div>
      </Link>
    </div>
  );
}
