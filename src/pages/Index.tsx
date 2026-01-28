import Header from '@/components/Header';
import Hero from '@/components/Hero';
import OurStory from '@/components/OurStory';
import MenuSection from '@/components/MenuSection';
import BestSellers from '@/components/BestSellers';
import Products from '@/components/Products';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
// import BookTable from '@/components/BookTable';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <OurStory />
        <MenuSection />
        <BestSellers />
        <Products />
        <Testimonials />
        <Blog />
        {/* <BookTable /> */}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
