import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream-dark">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🥟</span>
              <span className="font-display text-2xl font-bold text-secondary">
                Cha Cha Dimsum
              </span>
            </div>
            <p className="text-cream-dark/70 text-sm leading-relaxed">
              Dimsum autentik dengan cita rasa Tionghoa yang telah dipercaya sejak 2020. 
              Dibuat dengan bahan-bahan berkualitas dan resep tradisional.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-secondary">Hubungi Kami</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-cream-dark/70">
                  Jalan Air Dingin, Pekanbaru
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <p className="text-sm text-cream-dark/70">+62 812-3456-7890</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm text-cream-dark/70">
                  <p>Senin - Minggu</p>
                  <p>08:00 - 21:00 WIB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-secondary">Ikuti Kami</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary transition-colors group"
              >
                <Instagram className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary transition-colors group"
              >
                <Facebook className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
              </a>
            </div>
            <p className="mt-4 text-sm text-cream-dark/70">
              @chachadimsum.pku
            </p>
          </div>
        </div>

        <div className="border-t border-cream-dark/10 mt-8 pt-8 text-center">
          <p className="text-sm text-cream-dark/50">
            © 2024 Cha Cha Dimsum. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
