import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-dimsum.jpg';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Cha Cha Dimsum"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-secondary font-medium text-sm mb-6 animate-fade-up">
            🥟 Dimsum Autentik Pekanbaru
          </span>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Kelezatan{' '}
            <span className="text-secondary">Dimsum</span>{' '}
            dalam Setiap Gigitan
          </h1>
          
          <p className="text-cream-dark/80 text-lg md:text-xl mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Nikmati dimsum premium dengan resep tradisional Tionghoa, 
            dibuat segar setiap hari dengan bahan-bahan pilihan berkualitas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/menu">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-hero text-primary-foreground shadow-button hover:opacity-90 transition-opacity">
                Pesan Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="#about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-cream/30 text-cream hover:bg-cream/10">
                Tentang Kami
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <p className="text-3xl font-display font-bold text-secondary">5+</p>
              <p className="text-cream-dark/60 text-sm">Tahun Pengalaman</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-secondary">10K+</p>
              <p className="text-cream-dark/60 text-sm">Pelanggan Puas</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-secondary">15+</p>
              <p className="text-cream-dark/60 text-sm">Varian Menu</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
