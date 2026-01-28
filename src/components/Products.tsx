import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShoppingCart } from 'lucide-react';
import { products } from '@/data/mockData';

const Products = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="products" className="section-padding bg-background" ref={ref}>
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
          <h2 className="section-heading">Our Products</h2>
          <p className="section-subheading">
            Far far away, behind the word mountains, far from the countries Vokalia 
            and Consonantia, there live the blind texts.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-coffee-dark/0 group-hover:bg-coffee-dark/30 transition-colors duration-300" />
                {/* Quick add button on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-accent text-accent-foreground p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <ShoppingCart className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-heading font-bold text-coffee-dark">
                    {product.name}
                  </h3>
                  <span className="price-tag">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  {product.description}
                </p>
                <button className="btn-primary w-full text-center">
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

export default Products;
