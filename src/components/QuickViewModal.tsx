import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Product } from '../types/product';
import { Button } from './Button';
import { useCart } from '../context/CartContext';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || '');
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    onClose();
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
          className="relative w-full max-w-4xl bg-background/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-background/50 backdrop-blur-sm transition-all duration-luxury hover:bg-gold/20 focus:outline-hidden focus:ring-2 focus:ring-gold"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-sand" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Left: Product Image */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-black/20">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right: Product Details */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sand text-sm uppercase tracking-wider mb-2">
                    {product.category}
                  </p>
                  <h2 className="heading-section text-white">{product.name}</h2>
                </div>

                <p className="body-base text-sand">{product.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sand">Material</span>
                    <span className="text-white font-medium">{product.material}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sand">SKU</span>
                    <span className="text-white font-medium">{product.sku}</span>
                  </div>
                </div>

                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-3">
                    <label className="text-sand text-sm">Select Size</label>
                    <div className="flex gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border transition-all duration-luxury focus:outline-hidden focus:ring-2 focus:ring-gold ${
                            selectedSize === size
                              ? 'border-gold bg-gold/10 text-gold'
                              : 'border-white/20 text-sand hover:border-gold/50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Bottom Bar */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-sand">Price</span>
                  <span className="text-3xl font-display text-white">
                    ${product.price.toLocaleString()}
                  </span>
                </div>

                <Button
                  variant="primary"
                  className="w-full flex items-center justify-center gap-2"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}