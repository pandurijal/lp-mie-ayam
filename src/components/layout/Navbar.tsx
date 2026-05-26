import { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Cerita', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Testimoni', href: '#testimonial' },
  { label: 'Lokasi', href: '#location' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-secondary-black/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 text-primary-gold font-serif text-2xl font-bold">
          <UtensilsCrossed className="w-8 h-8" />
          <span>Mie Ayam Premium</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-secondary-white hover:text-primary-gold transition-colors font-medium text-sm tracking-wide uppercase"
            >
              {item.label}
            </a>
          ))}
          <Button
            variant="primary"
            size="sm"
            onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reservasi
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-primary-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-secondary-black/95 backdrop-blur-md border-t border-primary-gold/20 p-4 flex flex-col gap-4 shadow-xl">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-secondary-white hover:text-primary-gold py-2 text-center font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button
            variant="primary"
            className="w-full"
            onClick={() => {
              setIsMobileMenuOpen(false);
              document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Reservasi Sekarang
          </Button>
        </div>
      )}
    </nav>
  );
};
