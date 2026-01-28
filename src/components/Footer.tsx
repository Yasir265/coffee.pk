import { Coffee, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee-dark text-coffee-dark-foreground">
      {/* Main Footer */}
      <div className="container mx-auto py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 text-2xl font-heading font-bold text-cream mb-6">
              <Coffee className="w-8 h-8 text-accent" />
              Coffee
            </a>
            <p className="text-cream/70 mb-6">
              Far far away, behind the word mountains, far from the countries Vokalia 
              and Consonantia.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/1ACC8b72LY/?mibextid=wwXIfr"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/YasirKh318"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/goucho_801?igsh=MW5hd3Vzd3Bsd3djdQ%3D%3D&amp;utm_source=qr"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              
            </div>
          </div>

          {/* Open Hours */}
          <div>
            <div className="space-y-3 text-cream/70">
            <h4 className="text-lg font-heading font-bold text-cream mb-6">Open Hours</h4>
              <p className="flex justify-between">
                <span>Monday</span>
                <span>9:00 - 24:00</span>
              </p>
              <p className="flex justify-between">
                <span>Tuesday</span>
                <span>9:00 - 24:00</span>
              </p>
              <p className="flex justify-between">
                <span>Wednesday</span>
                <span>9:00 - 24:00</span>
              </p>
              <p className="flex justify-between">
                <span>Thursday</span>
                <span>9:00 - 24:00</span>
              </p>
              <p className="flex justify-between">
                <span>Friday</span>
                <span>9:00 - 02:00</span>
              </p>
              <p className="flex justify-between">
                <span>Saturday</span>
                <span>9:00 - 02:00</span>
              </p>
              <p className="flex justify-between">
                <span>Sunday</span>
                <span>9:00 - 02:00</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-heading font-bold text-cream mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Products', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-cream/70 hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-heading font-bold text-cream mb-6">Newsletter</h4>
            <p className="text-cream/70 mb-4">
              Subscribe to our newsletter to get the latest updates and offers.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/50 focus:border-accent outline-none transition-colors"
              />
              <button type="submit" className="btn-hero">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/60 text-sm">
            Copyright © {currentYear} All rights reserved 
          </p>
          <div className="flex gap-6 text-sm text-cream/60">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
