import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShoppingCart } from 'lucide-react';
import { bestSellers } from '@/data/mockData';

const BestSellers = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section-padding bg-cream-section" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent uppercase tracking-wider text-sm font-semibold mb-4 block">
            Discover
          </span>
          <h2 className="section-heading">Best Coffee Sellers</h2>
          <p className="section-subheading">
            Far far away, behind the word mountains, far from the countries Vokalia 
            and Consonantia, there live the blind texts.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-coffee-dark/0 group-hover:bg-coffee-dark/30 transition-colors duration-300" />
              </div>

              {/* Product Info */}
              <div className="p-6 text-center">
                <h3 className="text-lg font-heading font-bold text-coffee-dark mb-2">
                  {product.name}
                </h3>
                <p className="price-tag mb-3">${product.price.toFixed(2)}</p>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
