import { ChefHat, Leaf, Clock, Heart } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: ChefHat,
      title: 'Resep Tradisional',
      description: 'Menggunakan resep turun-temurun dari Chef berpengalaman.',
    },
    {
      icon: Leaf,
      title: 'Bahan Segar',
      description: 'Setiap bahan dipilih langsung dan fresh setiap hari.',
    },
    {
      icon: Clock,
      title: 'Dibuat Fresh',
      description: 'Dimsum dibuat saat dipesan untuk kesegaran maksimal.',
    },
    {
      icon: Heart,
      title: 'Dengan Cinta',
      description: 'Setiap porsi dibuat dengan sepenuh hati untuk Anda.',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background pattern-chinese">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-secondary font-medium text-sm mb-4">
              Tentang Kami
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Tradisi Rasa{' '}
              <span className="text-primary">Tionghoa Autentik</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Cha Cha Dimsum hadir di Pekanbaru untuk menyajikan cita rasa dimsum autentik 
              yang telah kami kembangkan sejak tahun 2020. Dengan komitmen pada kualitas 
              dan kesegaran, setiap dimsum kami dibuat dengan resep tradisional yang telah 
              diwariskan turun-temurun.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Kami percaya bahwa makanan yang baik harus dibuat dengan bahan-bahan terbaik 
              dan disajikan dengan sepenuh hati. Itulah mengapa kami selalu memilih bahan 
              premium dan memasaknya fresh setiap hari.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border/50"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground text-xs">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=500&fit=crop"
                    alt="Dimsum preparation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"
                    alt="Fresh ingredients"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=400&fit=crop"
                    alt="Bamboo steamer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src="https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=500&fit=crop"
                    alt="Dim sum served"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-gradient-hero text-primary-foreground rounded-full shadow-button">
              <span className="font-display font-bold">Sejak 2020</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
