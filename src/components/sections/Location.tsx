import { MapPin, Clock, Phone } from 'lucide-react';

export const Location = () => {
  return (
    <section id="location" className="py-24 bg-secondary-black/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white/5 rounded-2xl overflow-hidden">
          {/* Map */}
          <div className="h-[400px] lg:h-auto min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.997232338166!2d110.36420307436528!3d-7.791523677322964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5742a17e410d%3A0x6739343383411470!2sMalioboro%20Yogyakarta!5e0!3m2!1sen!2sid!4v1709123456789!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale invert contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          {/* Info */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <h2 className="text-primary-gold uppercase tracking-widest text-sm font-medium mb-4">Lokasi</h2>
            <h3 className="text-4xl font-serif text-primary-cream mb-8">
              Kunjungi <span className="italic text-primary-gold">Kami</span>
            </h3>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Alamat</h4>
                  <p className="text-secondary-white/70">Jl. Malioboro No. 123<br />Yogyakarta, DIY 55213</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-gold/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Jam Buka</h4>
                  <p className="text-secondary-white/70">Senin - Jumat: 10:00 - 22:00<br />Sabtu - Minggu: 09:00 - 23:00</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Kontak</h4>
                  <p className="text-secondary-white/70">+62 812 3456 7890<br />info@mieayampremium.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
