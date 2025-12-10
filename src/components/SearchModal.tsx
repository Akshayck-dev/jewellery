import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { products } from '../data/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(products);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase()) ||
          product.material.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/95 backdrop-blur-xl z-50 overflow-y-auto"
          onClick={onClose}
        >
          <div className="container mx-auto px-6 py-8" onClick={(e) => e.stopPropagation()}>
            {/* Search Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sand" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for jewelry..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 text-white placeholder-sand/50 focus:outline-hidden focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-luxury"
                />
              </div>
              <button
                onClick={onClose}
                className="p-3 text-sand hover:text-gold transition-colors"
                aria-label="Close search"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Results */}
            <div>
              <p className="text-sand mb-4">
                {results.length} {results.length === 1 ? 'result' : 'results'} found
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {results.map((product) => (
                  <a
                    key={product.id}
                    href={`#product-${product.id}`}
                    onClick={onClose}
                    className="group"
                  >
                    <div className="aspect-[3/4] mb-3 overflow-hidden rounded-lg">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-luxury group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-white font-medium mb-1 group-hover:text-gold transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sand text-sm mb-1">{product.material}</p>
                    <p className="text-gold font-medium">${product.price.toLocaleString()}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}