import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from './Button';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="py-20 bg-background border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center space-y-8"
        >
          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl text-white">Join the Atelier</h3>
            <p className="body-base text-sand">
              Receive private previews & early access.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3 bg-white/5 border border-white/10 text-white placeholder-sand/50 focus:outline-hidden focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-luxury"
            />
            <Button type="submit" variant="primary">
              Subscribe
            </Button>
          </form>

          {/* Footer Links */}
          <div className="pt-12 border-t border-white/10">
            <div className="flex flex-wrap justify-center gap-8 text-sm text-sand mb-6">
              <a href="#" className="hover:text-gold transition-colors duration-luxury">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors duration-luxury">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors duration-luxury">Contact</a>
              <a href="#" className="hover:text-gold transition-colors duration-luxury">Careers</a>
            </div>
            <p className="text-sand/60 text-sm">
              © {new Date().getFullYear()} Aurum Atelier. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}