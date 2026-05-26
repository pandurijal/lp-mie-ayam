import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1596450518788-b223057e040c?q=80&w=2070&auto=format&fit=crop"
          alt="Mie Ayam Premium Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-primary-gold uppercase tracking-[0.2em] text-sm md:text-base mb-4 block font-medium">
            Est. 2024 • Yogyakarta
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary-cream mb-6 leading-tight">
            Warisan Kuliner <br />
            <span className="italic text-primary-gold">Modern</span>
          </h1>
          <p className="text-secondary-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Nikmati kelezatan Mie Ayam premium dengan bahan pilihan terbaik, disajikan dalam suasana elegan di jantung kota Yogyakarta.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Reservasi Meja
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Lihat Menu
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};
