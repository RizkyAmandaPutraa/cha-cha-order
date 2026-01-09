import { useState } from 'react';
import { Product } from '@/types';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({
      title: "Ditambahkan ke keranjang!",
      description: `${quantity}x ${product.name} berhasil ditambahkan.`,
    });
    setQuantity(1);
    onClose();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium capitalize mb-2">
                    {product.category}
                  </span>
                  <DialogTitle className="font-display text-2xl font-bold text-foreground">
                    {product.name}
                  </DialogTitle>
                </div>
              </div>
            </DialogHeader>

            <div className="flex-1 mt-4">
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {product.description}
              </p>

              <div className="flex items-center gap-2 mb-4">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  product.isAvailable && product.stock > 0 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {product.isAvailable && product.stock > 0 
                    ? `Stok: ${product.stock} porsi` 
                    : 'Stok Habis'}
                </span>
              </div>

              <p className="font-display text-3xl font-bold text-primary mb-6">
                {formatPrice(product.price)}
              </p>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-foreground">Jumlah:</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 border-t border-border mb-4">
                <span className="text-sm text-muted-foreground">Total:</span>
                <span className="font-display text-2xl font-bold text-foreground">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!product.isAvailable || product.stock <= 0}
              className="w-full bg-gradient-hero text-primary-foreground shadow-button hover:opacity-90"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Tambah ke Keranjang
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
