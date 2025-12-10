import { motion } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { CartDrawer } from './CartDrawer';
import { SearchModal } from './SearchModal';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Top Bar - Announcement */}
        <div className="py-2 text-center border-b border-white/5">
          <p className="text-sm text-sand">
            Free shipping on orders over $500 | Lifetime warranty on all pieces
          </p>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <h1 className="font-display text-2xl text-gold tracking-wider">
              AURUM ATELIER
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#collection" className="text-white hover:text-gold transition-colors duration-luxury">
              Collection
            </a>
            <a href="#about" className="text-white hover:text-gold transition-colors duration-luxury">
              About
            </a>
            <a href="#craftsmanship" className="text-white hover:text-gold transition-colors duration-luxury">
              Craftsmanship
            </a>
            <a href="#contact" className="text-white hover:text-gold transition-colors duration-luxury">
              Contact
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-white hover:text-gold transition-colors duration-luxury focus:outline-hidden focus:ring-2 focus:ring-gold rounded-full"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              className="p-2 text-white hover:text-gold transition-colors duration-luxury focus:outline-hidden focus:ring-2 focus:ring-gold rounded-full relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-background text-xs rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-white hover:text-gold transition-colors duration-luxury focus:outline-hidden focus:ring-2 focus:ring-gold rounded-full relative"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-background text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors duration-luxury"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden py-4 border-t border-white/10"
          >
            <div className="flex flex-col gap-4">
              <a
                href="#collection"
                className="text-white hover:text-gold transition-colors duration-luxury py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Collection
              </a>
              <a
                href="#about"
                className="text-white hover:text-gold transition-colors duration-luxury py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#craftsmanship"
                className="text-white hover:text-gold transition-colors duration-luxury py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Craftsmanship
              </a>
              <a
                href="#contact"
                className="text-white hover:text-gold transition-colors duration-luxury py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </motion.nav>
        )}
      </div>

      {/* Modals */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
}