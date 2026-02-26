
"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Collections', href: '/collections' },
  { name: 'About', href: '/about' },
  { name: 'Concierge', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const pathname = usePathname();
  const instagramUrl = "https://www.instagram.com/blingish_jewels_?igsh=YXUxNjUyemUxZ2x4";

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const updateCartCount = () => {
      const savedCart = JSON.parse(localStorage.getItem('blingish-cart') || '[]');
      const count = savedCart.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0);
      setCartCount(count);
    };

    const handleVideoEnded = () => {
      setVideoEnded(true);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('blingish-video-ended', handleVideoEnded);
    
    updateCartCount();
    const interval = setInterval(updateCartCount, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('blingish-video-ended', handleVideoEnded);
      clearInterval(interval);
    };
  }, []);

  if (!mounted) return null;

  const isHome = pathname === '/';
  const isOpaque = !isHome || isScrolled || videoEnded;

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
      isOpaque 
        ? "bg-background py-4 border-b border-white/5" 
        : "bg-transparent py-6 border-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <button 
          className="lg:hidden text-foreground hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Nav Links Left */}
        <div className="hidden lg:flex items-center space-x-12 flex-1">
          {navLinks.slice(0, 2).map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-[11px] font-light tracking-[0.4em] uppercase hover:text-primary transition-colors text-white/70"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Branding */}
        <Link href="/" className="flex flex-col items-center shrink-0">
          <span className="text-2xl font-headline tracking-[0.5em] uppercase text-primary leading-none">Blingish</span>
          <span className="text-[9px] tracking-[0.6em] uppercase font-light text-muted-foreground mt-2">Jewels</span>
        </Link>

        {/* Desktop Nav Links Right */}
        <div className="hidden lg:flex items-center justify-end space-x-12 flex-1">
          {navLinks.slice(2).map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-[11px] font-light tracking-[0.4em] uppercase hover:text-primary transition-colors text-white/70"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center ml-4 border-l border-white/10 pl-8 space-x-6">
            <Link href={instagramUrl} target="_blank" className="text-white/70 hover:text-primary transition-colors">
              <Instagram className="w-4 h-4" />
            </Link>
            <Link href="/cart" className="relative">
              <ShoppingBag className="w-4 h-4 text-white/70 hover:text-primary transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Icons */}
        <div className="lg:hidden flex items-center space-x-4">
          <Link href={instagramUrl} target="_blank" className="text-white/70">
            <Instagram className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 text-white/70" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-[100] flex flex-col p-10 animate-in fade-in duration-300">
          <div className="flex justify-between items-center mb-20">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex flex-col">
              <span className="text-xl font-headline tracking-[0.5em] uppercase text-primary">Blingish</span>
              <span className="text-[7px] tracking-[0.6em] uppercase font-light text-muted-foreground mt-1">Jewels</span>
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>
          <div className="flex flex-col space-y-10 items-center text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-lg font-light tracking-[0.4em] uppercase text-white/90 hover:text-primary transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href={instagramUrl} 
              target="_blank"
              className="text-lg font-light tracking-[0.4em] uppercase text-primary flex items-center gap-3 pt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Instagram className="w-5 h-5" /> Instagram
            </Link>
          </div>
          
          <div className="mt-auto pb-10 text-center">
             <div className="h-[1px] w-12 bg-primary/20 mx-auto mb-8" />
             <p className="text-[8px] tracking-[0.5em] uppercase text-muted-foreground font-light">
               The Private Atelier Experience
             </p>
          </div>
        </div>
      )}
    </nav>
  );
}
