"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ArrowRight, Trash2, ArrowLeft } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock products data that matches what would be in wishlist
  const allProducts = [
    { id: 'ring-1', name: 'Roseate Halo Ring', price: '$4,200', image: PlaceHolderImages.find(i => i.id === 'product-ring-1'), collection: 'Roseate Dreams' },
    { id: 'necklace-1', name: 'Celestial Gold Pendant', price: '$2,850', image: PlaceHolderImages.find(i => i.id === 'product-necklace-1'), collection: 'Celestial Radiance' },
    { id: 'earrings-1', name: 'Artisan Pearl Drops', price: '$1,900', image: PlaceHolderImages.find(i => i.id === 'product-earrings-1'), collection: 'Verdant Aura' },
  ];

  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem('blingish-wishlist') || '[]');
    const items = allProducts.filter(p => savedIds.includes(p.id));
    setWishlistItems(items);
    setLoading(false);
  }, []);

  const removeFromWishlist = (id: string) => {
    const savedIds = JSON.parse(localStorage.getItem('blingish-wishlist') || '[]');
    const newIds = savedIds.filter((item: string) => item !== id);
    localStorage.setItem('blingish-wishlist', JSON.stringify(newIds));
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  if (loading) return null;

  return (
    <div className="pt-48 pb-24">
      <div className="container mx-auto px-6">
        <Link href="/collections" className="inline-flex items-center text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-3 h-3 mr-4 transition-transform group-hover:-translate-x-1" />
          Return to Gallery
        </Link>

        <header className="mb-24 animate-fade-in-up">
          <span className="text-primary text-sm tracking-extreme uppercase mb-4 block">Personal Selection</span>
          <h1 className="text-5xl md:text-7xl mb-8 leading-tight">Your Wishlist</h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-2xl">
            A private curated collection of your favorite pieces from the Blingish Atelier. Save these for future consideration or share with our concierge for a private viewing.
          </p>
        </header>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {wishlistItems.map((item) => (
              <div key={item.id} className="group flex flex-col bg-card/20 border border-white/5 p-6 hover:border-primary/30 transition-all duration-500">
                <div className="relative aspect-square mb-6 overflow-hidden bg-muted">
                  {item.image && (
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <button 
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-4 right-4 p-2 bg-background/50 backdrop-blur-sm border border-white/10 hover:bg-destructive hover:text-white transition-all duration-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-[10px] tracking-extreme uppercase text-muted-foreground mb-2">{item.collection}</span>
                <h3 className="text-xl mb-2 tracking-luxury uppercase">{item.name}</h3>
                <p className="text-primary font-light tracking-luxury mb-8">{item.price}</p>
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <Link href={`/product/${item.id}`} className="text-[10px] tracking-extreme uppercase flex items-center hover:text-primary transition-colors">
                    View Details <ArrowRight className="ml-2 w-3 h-3" />
                  </Link>
                  <Button size="sm" variant="outline" className="text-[10px] h-8 tracking-luxury uppercase">
                    Inquire
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border border-dashed border-white/10">
            <Heart className="w-12 h-12 text-muted-foreground/20 mx-auto mb-6" />
            <h2 className="text-2xl mb-4">Your wishlist is currently empty</h2>
            <p className="text-muted-foreground mb-8 font-light">Explore our collections to find pieces that resonate with your style.</p>
            <Button asChild variant="outline" className="tracking-extreme uppercase">
              <Link href="/collections">Browse Collections</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
