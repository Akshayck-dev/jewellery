import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { Product } from '../types/product';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
      whileHover={{ y: -8 }}
      className="group relative cursor-pointer"
      onClick={() => onQuickView(product)}
    >
      <div className="glass-card p-6 h-full transition-all duration-luxury ease-luxury hover:shadow-card-hover hover:border-gold/50">
        {/* Wishlist Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isWishlisted) {
              removeFromWishlist(product.id);
            } else {
              addToWishlist(product);
            }
          }}
          className="absolute top-8 right-8 z-10 p-2 rounded-full bg-background/50 backdrop-blur-sm transition-all duration-luxury hover:bg-gold/20 focus:outline-hidden focus:ring-2 focus:ring-gold"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-5 h-5 transition-all duration-luxury ${
              isWishlisted ? 'fill-gold text-gold' : 'text-sand'
            }`}
          />
        </button>

        {/* Product Image */}
        <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-lg">
          <motion.img
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
          />
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="font-display text-xl text-white group-hover:text-gold transition-colors duration-luxury">
            {product.name}
          </h3>
          <p className="text-sand text-sm">{product.material}</p>
          <p className="font-body text-lg text-white font-medium">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}