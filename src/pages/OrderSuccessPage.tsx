import { useParams, Link } from 'react-router-dom';
import { useOrders } from '@/context/OrderContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home, Phone, MapPin, Package } from 'lucide-react';

export default function OrderSuccessPage() {
  const { orderId } = useParams();
  const { getOrderById } = useOrders();
  const order = orderId ? getOrderById(orderId) : undefined;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 md:pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center py-12">
            {/* Success Icon */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center animate-scale-in">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-up">
              Pesanan Berhasil!
            </h1>
            
            <p className="text-muted-foreground mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Terima kasih telah memesan di Cha Cha Dimsum. 
              Pesanan Anda sedang kami proses.
            </p>

            {order && (
              <div className="bg-card rounded-xl border border-border p-6 text-left mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Nomor Pesanan</p>
                    <p className="font-display text-xl font-bold text-primary">{order.id}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium capitalize">
                    {order.status === 'pending' ? 'Menunggu Konfirmasi' : order.status}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Package className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Metode Pembayaran</p>
                      <p className="font-medium">{order.paymentMethod}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Alamat Pengiriman</p>
                      <p className="font-medium">{order.customer.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">No. HP</p>
                      <p className="font-medium">{order.customer.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total Pembayaran</span>
                    <span className="text-primary">{formatPrice(order.total)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20 text-left mb-8 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-sm">
                <strong>Langkah Selanjutnya:</strong>
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                <li>Tim kami akan menghubungi Anda via WhatsApp untuk konfirmasi</li>
                <li>Jika memilih Transfer Bank, silakan lakukan pembayaran dan kirim bukti transfer</li>
                <li>Pesanan akan segera disiapkan dan dikirim ke alamat Anda</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Home className="h-4 w-4 mr-2" />
                  Kembali ke Beranda
                </Button>
              </Link>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Hubungi via WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
