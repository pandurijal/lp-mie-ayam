import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    id: 1,
    name: "Sultan Hamengku Buwono X (Fictional)",
    role: "Tokoh Masyarakat",
    content: "Cita rasa yang sungguh otentik, mengingatkan pada resep leluhur namun dengan penyajian yang sangat modern dan elegan. Mie ayam terbaik yang pernah saya cicipi di Yogyakarta.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Sarah Wijaya",
    role: "Food Blogger",
    content: "Tekstur mienya sempurna, kenyal namun lembut. Topping ayamnya dimasak dengan bumbu rahasia yang meresap sempurna. Suasana restorannya pun sangat cozy dan premium.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Executive Chef",
    content: "Sebagai seorang chef, saya sangat mengapresiasi penggunaan bahan-bahan berkualitas tinggi di sini. Truffle oil pada menu signature-nya memberikan aroma yang luar biasa.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop"
  }
];

export const Testimonial = () => {
  return (
    <section id="testimonial" className="py-20 bg-primary-cream/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-gold rounded-full filter blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-maroon rounded-full filter blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-gold mb-4">
            Kata Mereka
          </h2>
          <div className="w-24 h-1 bg-primary-gold mx-auto mb-6" />
          <p className="text-secondary-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Dengarkan pengalaman para penikmat kuliner yang telah mencicipi kelezatan Mie Ayam Premium kami.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-secondary-black/50 backdrop-blur-sm border border-primary-gold/20 p-8 rounded-xl hover:border-primary-gold/50 transition-colors group relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-gold/10 group-hover:text-primary-gold/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-gold/50">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-primary-cream">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-secondary-white/60">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary-gold fill-primary-gold" />
                ))}
              </div>

              <p className="text-secondary-white/80 italic leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
