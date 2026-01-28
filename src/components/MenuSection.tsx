import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { stats } from '@/data/mockData';

const MenuSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="menu" className="section-padding bg-dark-section" ref={ref}>
      <div className="container mx-auto">
        {/* Menu Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent uppercase tracking-wider text-sm font-semibold mb-4 block">
            Discover
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-cream mb-4">
            Our Menu
          </h2>
          <p className="text-cream/70 text-lg mb-8">
            Far far away, behind the word mountains, far from the countries Vokalia 
            and Consonantia, there live the blind texts. Separated they live in 
            Bookmarksgrove right at the coast of the Semantics.
          </p>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-accent hover:text-accent/80 uppercase tracking-wider text-sm font-semibold transition-colors"
          >
            View Full Menu →
          </a>
        </motion.div>

        {/* Stats Counter */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="stat-number text-cream">
                {statsInView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : (
                  0
                )}
                {stat.suffix && <span>{stat.suffix}</span>}
              </div>
              <p className="stat-label text-cream/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
