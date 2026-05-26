import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const menuItems = [
  {
    id: 1,
    title: 'Mie Ayam Truffle Wagyu',
    description: 'Mie buatan tangan dengan topping Wagyu A5, minyak truffle, dan jamur shitake.',
    price: 'Rp 150.000',
    image: 'https://images.unsplash.com/photo-1544025162-d76690b67f11?q=80&w=800&auto=format&fit=crop',
    isChefChoice: true,
  },
  {
    id: 2,
    title: 'Mie Ayam Charsiu',
    description: 'Potongan ayam charsiu panggang madu dengan sawi organik dan pangsit goreng.',
    price: 'Rp 85.000',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop',
    isChefChoice: false,
  },
  {
    id: 3,
    title: 'Mie Yamin Komplit',
    description: 'Mie manis gurih dengan bakso urat, ceker lunak, dan kuah kaldu ayam kampung.',
    price: 'Rp 75.000',
    image: 'https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?q=80&w=800&auto=format&fit=crop',
    isChefChoice: false,
  },
];

export const Menu = () => {
  return (
    <section id="menu" className="py-24 bg-secondary-black/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary-gold uppercase tracking-widest text-sm font-medium mb-4">Menu Pilihan</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-primary-cream">
            Sajian <span className="italic text-primary-gold">Istimewa</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-colors duration-300"
            >
              {item.isChefChoice && (
                <div className="absolute top-4 right-4 z-10 bg-primary-gold text-secondary-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Chef's Choice
                </div>
              )}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-serif text-primary-cream font-bold group-hover:text-primary-gold transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-primary-gold font-bold">{item.price}</span>
                </div>
                <p className="text-secondary-white/70 text-sm mb-6 line-clamp-2">
                  {item.description}
                </p>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary-gold group-hover:text-secondary-black">
                  Pesan Sekarang
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="ghost">
            Lihat Menu Lengkap &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
};
