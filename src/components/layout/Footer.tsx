import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-secondary-black border-t border-primary-gold/20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-primary-gold font-bold">Mie Ayam Premium</h3>
            <p className="text-secondary-white/80 leading-relaxed">
              Warisan kuliner tradisional dengan sentuhan modern. Kami menyajikan mie ayam terbaik dengan bahan-bahan premium pilihan untuk pengalaman rasa yang tak terlupakan.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-primary-gold hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-primary-gold hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-primary-gold hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xl font-serif text-primary-cream font-bold">Hubungi Kami</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-secondary-white/80">
                <MapPin className="w-5 h-5 text-primary-gold shrink-0 mt-1" />
                <p>Jl. Malioboro No. 123, Yogyakarta, DIY 55213</p>
              </div>
              <div className="flex items-center gap-3 text-secondary-white/80">
                <Phone className="w-5 h-5 text-primary-gold shrink-0" />
                <p>+62 812 3456 7890</p>
              </div>
              <div className="flex items-center gap-3 text-secondary-white/80">
                <Mail className="w-5 h-5 text-primary-gold shrink-0" />
                <p>info@mieayampremium.com</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-xl font-serif text-primary-cream font-bold">Jam Operasional</h4>
            <div className="space-y-3 text-secondary-white/80">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary-gold shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-white">Senin - Jumat</p>
                  <p>10:00 - 22:00 WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary-gold shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-white">Sabtu - Minggu</p>
                  <p>09:00 - 23:00 WIB</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-secondary-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Mie Ayam Premium Yogyakarta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
