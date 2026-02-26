"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    const savedCart = JSON.parse(localStorage.getItem('blingish-cart') || '[]');
    setCartItems(savedCart);
    setLoading(false);
  }, []);

  const removeFromCart = (id: string) => {
    const newCart = cartItems.filter(item => item.id !== id);
    setCartItems(newCart);
    localStorage.setItem('blingish-cart', JSON.stringify(newCart));
    toast({
      title: "Removed from Collection",
      description: "Item has been removed from your selection.",
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    const newCart = cartItems.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, (item.quantity || 1) + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(newCart);
    localStorage.setItem('blingish-cart', JSON.stringify(newCart));
  };

  const totalItems = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const handleProceedToInquiry = () => {
    if (cartItems.length === 0) return;

    const phoneNumber = "917667221743";
    let message = "Hello Blingish Jewels! I would like to inquire about the following pieces in my collection:\n\n";
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.collection}) - Quantity: ${item.quantity || 1}\n`;
    });
    
    message += `\nTotal Items: ${totalItems}\n\nPlease let me know the next steps for my inquiry.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (!mounted || loading) return null;

  return (
    <div className="pt-48 pb-32 min-h-screen bg-background">
      <div className="container mx-auto px-6">
        <Link href="/collections" className="inline-flex items-center text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-3 h-3 mr-4 transition-transform group-hover:-translate-x-1" />
          Return to Gallery
        </Link>

        <h1 className="text-3xl md:text-5xl font-light tracking-luxury uppercase mb-20 text-center animate-fade-in-up">Your Cart</h1>
        
        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              {cartItems.map((item) => {
                const imageSrc = item.img || (item.images && item.images[0]) || "https://picsum.photos/seed/blingish-fallback/400/400";
                
                return (
                  <div key={item.id} className="group flex flex-col md:flex-row bg-card/20 border border-white/5 p-8 rounded-[2rem] hover:border-primary/20 transition-all duration-700">
                    <div className="relative w-full md:w-48 aspect-square mb-6 md:mb-0 overflow-hidden rounded-[1.5rem] bg-muted shrink-0">
                      <Image
                        src={imageSrc}
                        alt={item.name || "Jewelry Piece"}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint="jewelry piece"
                      />
                    </div>
                    
                    <div className="md:ml-10 flex-grow flex flex-col justify-center">
                      <span className="text-[9px] tracking-extreme uppercase text-primary/60 mb-2">{item.collection}</span>
                      <h3 className="text-2xl mb-2 font-light tracking-luxury uppercase">{item.name}</h3>
                      <p className="text-muted-foreground text-xs font-light tracking-widest mb-6">{item.price}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center space-x-6 bg-background/50 rounded-full px-6 py-2 border border-white/5">
                          <button onClick={() => updateQuantity(item.id, -1)} className="text-muted-foreground hover:text-primary transition-colors">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-light w-4 text-center">{item.quantity || 1}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="text-muted-foreground hover:text-primary transition-colors">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-all duration-300 flex items-center text-[9px] tracking-extreme uppercase"
                        >
                          Remove <Trash2 className="ml-2 w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-primary/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem]">
                <h2 className="text-xl mb-8 tracking-luxury uppercase font-light">Summary</h2>
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between text-[10px] tracking-extreme uppercase text-muted-foreground">
                    <span>Items</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="flex justify-between text-[10px] tracking-extreme uppercase text-muted-foreground">
                    <span>Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="h-[1px] bg-white/10" />
                  <div className="flex justify-between text-sm tracking-luxury uppercase">
                    <span>Total</span>
                    <span className="text-primary">On Inquiry</span>
                  </div>
                </div>
                
                <Button 
                  onClick={handleProceedToInquiry}
                  className="w-full h-16 tracking-extreme uppercase text-[10px] bg-primary hover:bg-primary/90 transition-all duration-700 rounded-full"
                >
                  Proceed to Inquiry <ArrowRight className="ml-3 w-4 h-4" />
                </Button>
                <p className="text-[8px] tracking-[0.3em] uppercase text-muted-foreground/60 text-center mt-6 leading-relaxed">
                  A personal concierge will contact you within 24 hours to finalize your collection.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-32 text-center border border-dashed border-white/10 rounded-[3rem]">
            <ShoppingBag className="w-12 h-12 text-muted-foreground/20 mx-auto mb-8" />
            <h2 className="text-2xl mb-6 font-light tracking-luxury uppercase">Your collection is empty</h2>
            <p className="text-muted-foreground mb-12 font-light tracking-wide text-sm max-w-sm mx-auto leading-relaxed">
              Explore our permanent collection to find pieces that resonate with your individual radiance.
            </p>
            <Button asChild variant="outline" className="tracking-extreme uppercase px-10 h-14 rounded-full border-white/10 hover:bg-white/5">
              <Link href="/collections">Explore Collections</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
