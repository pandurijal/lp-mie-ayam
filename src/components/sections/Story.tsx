import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Story = () => {
  const { ref, controls } = useScrollAnimation();

  const timelineEvents = [
    { year: '1985', title: 'Resep Warisan', description: 'Nenek moyang kami menciptakan resep mie ayam dengan bumbu rahasia.' },
    { year: '2010', title: 'Generasi Kedua', description: 'Memulai usaha kecil di sudut pasar tradisional Yogyakarta.' },
    { year: '2024', title: 'Wajah Baru', description: 'Menghadirkan cita rasa autentik dalam balutan kemewahan modern.' },
  ];

  return (
    <section id="story" className="py-24 bg-secondary-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1000&auto=format&fit=crop"
                alt="Chef Preparing Noodles"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border-2 border-primary-gold/30 rounded-full hidden md:block" />
          </motion.div>

          {/* Content Side */}
          <div ref={ref}>
            <motion.div
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
              }}
            >
              <h2 className="text-primary-gold uppercase tracking-widest text-sm font-medium mb-4">Cerita Kami</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary-cream mb-8">
                Sebuah Perjalanan <span className="italic text-primary-gold">Rasa</span>
              </h3>
              
              <div className="prose prose-invert prose-lg mb-12">
                <p className="text-secondary-white/80 font-light leading-relaxed">
                  <span className="float-left text-5xl font-serif text-primary-gold mr-3 mt-[-10px]">B</span>
                  ermula dari resep keluarga yang dijaga ketat selama tiga generasi, Mie Ayam Premium Yogyakarta hadir untuk mengangkat kuliner jalanan menjadi sajian berkelas dunia. Kami percaya bahwa kemewahan sejati terletak pada kejujuran rasa dan kualitas bahan.
                </p>
                <blockquote className="border-l-2 border-primary-gold pl-6 my-8 italic text-xl text-primary-cream font-serif">
                  "Kami tidak hanya menyajikan makanan, tetapi juga menghidangkan kenangan dan tradisi dalam setiap mangkuk."
                </blockquote>
              </div>

              {/* Timeline */}
              <div className="space-y-8 border-l border-primary-gold/20 pl-8 ml-2">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-secondary-black border-2 border-primary-gold" />
                    <span className="text-primary-gold font-bold text-lg block mb-1">{event.year}</span>
                    <h4 className="text-white font-serif text-xl mb-1">{event.title}</h4>
                    <p className="text-secondary-white/60 text-sm">{event.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
