"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '/collections' },
    { name: 'Bespoke', href: '/bespoke' },
    { name: 'About', href: '/about' },
    { name: 'Concierge', href: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled ? "glass-nav py-4" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <button 
          className="lg:hidden text-foreground hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-12 flex-1">
          {navLinks.slice(0, 2).map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-xs font-medium tracking-luxury uppercase hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Branding */}
        <Link href="/" className="flex flex-col items-center shrink-0">
          <span className="text-xl lg:text-2xl font-headline tracking-extreme uppercase text-primary leading-none">Blinkis</span>
          <span className="text-[8px] lg:text-[10px] tracking-extreme uppercase font-light text-muted-foreground mt-1">Atelier</span>
        </Link>

        {/* Desktop Nav Links 2 */}
        <div className="hidden lg:flex items-center justify-end space-x-12 flex-1">
          {navLinks.slice(2).map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-xs font-medium tracking-luxury uppercase hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center space-x-6 ml-4 border-l border-white/10 pl-10">
            <Link href="/wishlist">
              <Heart className="w-4 h-4 hover:text-primary transition-colors" />
            </Link>
            <Link href="/cart">
              <ShoppingBag className="w-4 h-4 hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>

        {/* Mobile Action Icons */}
        <div className="lg:hidden flex items-center space-x-4">
          <Link href="/wishlist">
            <Heart className="w-5 h-5" />
          </Link>
          <Link href="/cart">
            <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-[60] flex flex-col p-10 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-16">
            <span className="text-2xl font-headline tracking-extreme uppercase text-primary">Blinkis</span>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-2xl font-headline tracking-luxury uppercase"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/wishlist" 
              className="text-2xl font-headline tracking-luxury uppercase flex items-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Wishlist <Heart className="ml-4 w-6 h-6" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
