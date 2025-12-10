import { motion } from 'framer-motion';

const values = [
  {
    title: 'Masterful Craftsmanship',
    description: 'Each piece is hand-crafted by artisans with decades of experience, ensuring unparalleled quality and attention to detail.'
  },
  {
    title: 'Ethical Sourcing',
    description: 'We partner only with certified suppliers who share our commitment to responsible mining and fair labor practices.'
  },
  {
    title: 'Lifetime Care',
    description: 'Every Aurum piece comes with complimentary lifetime cleaning, maintenance, and repair services.'
  }
];

export function WhyAurum() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Video */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black/20"
          >
            <img
              src="https://images.unsplash.com/photo-1598011077297-9d340d222163?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxM3x8bHV4dXJ5JTIwZ29sZCUyMG5lY2tsYWNlJTIwcGVuZGFudCUyMGpld2VscnklMjBvbiUyMGRhcmslMjBiYWNrZ3JvdW5kJTIwc3R1ZGlvJTIwbGlnaHRpbmclMjBlbGVnYW50fGVufDB8MXx8YmxhY2t8MTc2NTM4ODMzNnww&ixlib=rb-4.1.0&q=85"
              alt="Luxury jewelry craftsmanship - Photo by Maxim Mox on Unsplash"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
          </motion.div>

          {/* Right: Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="heading-section text-white mb-4">Why Aurum Atelier</h2>
              <p className="body-large text-sand">
                We believe luxury should never come at the expense of ethics or quality.
              </p>
            </div>

            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="glass-card p-6 hover:border-gold/30 transition-all duration-luxury"
                >
                  <h3 className="font-display text-xl text-white mb-2">{value.title}</h3>
                  <p className="body-base text-sand">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}