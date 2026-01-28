import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Coffee, Truck, Award } from 'lucide-react';
import { serviceFeatures } from '@/data/mockData';

const iconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee className="w-10 h-10" />,
  truck: <Truck className="w-10 h-10" />,
  award: <Award className="w-10 h-10" />,
};

const OurStory = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="section-padding bg-cream-section" ref={ref}>
      <div className="container mx-auto">
        {/* Story Content */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent uppercase tracking-wider text-sm font-semibold mb-4 block">
            About Us
          </span>
          <h2 className="section-heading">Our Story</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Far far away, behind the word mountains, far from the countries Vokalia and 
            Consonantia, there live the blind texts. Separated they live in Bookmarksgrove 
            right at the coast of the Semantics, a large language ocean. A small river named 
            Duden flows by their place and supplies it with the necessary regelialia. It is a 
            paradisematic country, in which roasted parts of sentences fly into your mouth. 
            Even the all-powerful Pointing has no control about the blind texts it is an almost 
            unorthographic life. One day however a small line of blind text by the name of 
            Lorem Ipsum decided to leave for the far World of Grammar.
          </p>
        </motion.div>

        {/* Service Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {serviceFeatures.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="text-center p-8 bg-card rounded-sm shadow-md card-hover"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="icon-box mx-auto">
                {iconMap[feature.icon]}
              </div>
              <h3 className="text-xl font-heading font-bold text-coffee-dark mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStory;
