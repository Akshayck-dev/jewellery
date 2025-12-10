import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button } from './Button';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-background pt-32">
      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
            style={{ opacity }}
            className="space-y-8"
          >
            <motion.h1 
              className="heading-hero text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Heirlooms, Reimagined.
            </motion.h1>
            
            <motion.p 
              className="body-large text-sand max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Meticulously crafted jewelry — responsibly sourced, eternally timeless.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button variant="primary">
                Explore the Signature Collection
              </Button>
              <Button variant="ghost">
                Book a Private Consultation
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Hero Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.2, 0.9, 0.2, 1] }}
            style={{ y }}
            className="relative"
          >
            <div className="shimmer rounded-2xl overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1591396400991-b61984a47071?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxMHx8bHV4dXJ5JTIwZ29sZCUyMGRpYW1vbmQlMjByaW5nJTIwb24lMjBibGFjayUyMHZlbHZldCUyMHN0dWRpbyUyMGxpZ2h0aW5nJTIwZWxlZ2FudCUyMG1pbmltYWxpc3R8ZW58MHwxfHxibGFja3wxNzY1Mzg4MzM2fDA&ixlib=rb-4.1.0&q=85"
                alt="Luxury gold diamond ring on black surface - Photo by Amr Taha™ on Unsplash"
                className="w-full h-auto object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}