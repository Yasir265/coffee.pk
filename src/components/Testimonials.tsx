import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';
import { testimonials } from '@/data/mockData';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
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
            Testimonial
          </span>
          <h2 className="section-heading">Customers Says</h2>
          <p className="section-subheading">
            Far far away, behind the word mountains, far from the countries Vokalia 
            and Consonantia, there live the blind texts.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="testimonials-swiper pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-card p-8 rounded-sm shadow-md text-center h-full flex flex-col">
                  <Quote className="w-10 h-10 text-accent/30 mx-auto mb-4" />
                  <p className="testimonial-quote flex-1 mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex flex-col items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-16 h-16 rounded-full object-cover mb-4 border-4 border-accent/20"
                      loading="lazy"
                    />
                    <h4 className="font-heading font-bold text-coffee-dark">
                      {testimonial.author}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .testimonials-swiper .swiper-pagination-bullet {
          background: hsl(var(--primary));
          opacity: 0.3;
          width: 10px;
          height: 10px;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          background: hsl(var(--accent));
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
