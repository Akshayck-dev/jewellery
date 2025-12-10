import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Rings',
    image: 'https://images.unsplash.com/photo-1605089315599-ca966e96b56a?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
    count: '24 pieces'
  },
  {
    name: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1569397288884-4d43d6738fbd?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
    count: '18 pieces'
  },
  {
    name: 'Earrings',
    image: 'https://pixabay.com/get/gbc7d465c39f529225bdadffd40f72fde9c593663bb4ed0ce4cc70191c96f23f64971ab0b1c2c6c3e7b408acd0eba9639.jpg',
    count: '32 pieces'
  },
  {
    name: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1648370419255-b265731f6450?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
    count: '16 pieces'
  }
];

export function CategoryBanner() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-section text-white mb-4">Shop by Category</h2>
          <p className="body-large text-sand">Discover our curated collections</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.a
              key={category.name}
              href={`#${category.name.toLowerCase()}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-luxury group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="font-display text-2xl text-white mb-1 group-hover:text-gold transition-colors duration-luxury">
                  {category.name}
                </h3>
                <p className="text-sand text-sm">{category.count}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}