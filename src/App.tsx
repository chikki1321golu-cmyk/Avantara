import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  MessageCircle,
  ArrowRight,
  Award,
  Sparkles,
  Heart
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "glass-nav py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl tracking-widest font-bold text-gold">AVANTARA</span>
          <span className="text-[10px] uppercase tracking-[0.3em] mt-1 opacity-70 hidden sm:block">Spa & Wellness</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-[11px] uppercase tracking-widest font-semibold hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:07203819345"
            className="bg-gold text-white px-6 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-ink transition-all duration-300"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ink"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream border-b border-ink/5 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-lg font-serif tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:07203819345"
              className="bg-gold text-white text-center py-4 rounded-xl font-bold tracking-widest uppercase text-sm"
            >
              Call to Book
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Spa Atmosphere"
          className="w-full h-full object-cover scale-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-2xl text-white"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gold" />
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">The Ultimate Sanctuary</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8">
            Elevate Your <br />
            <span className="italic text-gold">Senses.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light mb-10 max-w-lg leading-relaxed">
            Experience the pinnacle of relaxation at Avantara Spa. A haven of tranquility in the heart of Bopal, Ahmedabad.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(197, 160, 89, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const element = document.getElementById('services');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gold hover:bg-white hover:text-ink text-white px-10 py-5 rounded-full font-bold tracking-widest uppercase text-xs transition-all duration-500 flex items-center gap-3 group"
            >
              Explore Treatments
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <div className="flex items-center gap-4 px-2">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-ink bg-gray-300 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-gold">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <p className="text-[10px] uppercase tracking-tighter text-white/60">86+ Happy Clients</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="glass-nav p-6 rounded-2xl border border-white/10 text-ink">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Opening Hours</p>
              <p className="font-bold text-sm">Open 24 Hours</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Location</p>
              <p className="font-bold text-sm">TRP Mall, Bopal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Deep Tissue Massage",
      desc: "Targeting deep layers of muscle and connective tissue for chronic pain relief.",
      price: "From ₹1,499",
      img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Swedish Relaxation",
      desc: "A gentle, full-body massage to relax muscles and increase oxygen flow.",
      price: "From ₹1,299",
      img: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Aromatherapy",
      desc: "Combining therapeutic touch with essential oils for emotional and physical healing.",
      price: "From ₹1,699",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Hot Stone Therapy",
      desc: "Warmed stones placed on key points to melt away tension and balance energy.",
      price: "From ₹1,999",
      img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Signature Treatments</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-6">Art of Wellness</h2>
          <p className="text-ink/60 font-light leading-relaxed">
            Discover a curated selection of therapies designed to restore balance to your body and mind. 
            Each session is tailored to your unique needs by our expert therapists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/40 transition-colors" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="bg-white/90 backdrop-blur text-ink px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {service.price}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-serif mb-2 group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-sm text-ink/50 font-light leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000" 
                alt="Spa Interior" 
                className="rounded-[40px] luxury-shadow"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-full -z-0 opacity-10 blur-3xl" />
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-40 h-80 border border-gold/20 rounded-full -z-0" />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl luxury-shadow z-20 hidden md:block">
              <p className="text-4xl font-serif text-gold mb-1">4.7</p>
              <div className="flex text-gold mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Google Rating</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">About Avantara</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
              A Journey to <br />
              <span className="italic">Inner Peace.</span>
            </h2>
            <p className="text-lg text-ink/70 font-light leading-relaxed mb-8">
              Located in the vibrant TRP Mall of Bopal, Avantara Spa is more than just a massage center—it's a sanctuary designed to transport you away from the stresses of modern life.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Expert Staff</h4>
                  <p className="text-xs text-ink/50 leading-relaxed">Highly trained therapists with years of experience.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Premium Oils</h4>
                  <p className="text-xs text-ink/50 leading-relaxed">We use only the finest organic essential oils.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Genuine Care</h4>
                  <p className="text-xs text-ink/50 leading-relaxed">Dedicated to your well-being and comfort.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">24/7 Access</h4>
                  <p className="text-xs text-ink/50 leading-relaxed">Relaxation on your schedule, anytime.</p>
                </div>
              </div>
            </div>
            <button className="text-gold font-bold tracking-widest uppercase text-xs flex items-center gap-3 hover:gap-5 transition-all">
              Learn More About Us <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: "White crown spa",
      text: "Very nice experience with customer friendly staff and they are genuine for massage I LOVE❤ AVANTARA SPA TRP MALL BOPAL 🥰🥰🥰🥰😍",
      rating: 5,
      date: "A week ago"
    },
    {
      name: "Jenune Service",
      text: "Jenune service by avantara spa and good rooms and staff. Highly recommended for anyone looking for quality relaxation.",
      rating: 5,
      date: "1 month ago"
    },
    {
      name: "Local Guide",
      text: "One of the best spas in Ahmedabad. The ambiance is very luxurious and the staff is professional.",
      rating: 4,
      date: "3 months ago"
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-ink text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
          <div className="max-w-xl">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Client Experiences</span>
            <h2 className="text-5xl md:text-6xl font-serif">What Our Guests <br /> <span className="italic text-gold">Are Saying.</span></h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-4xl font-serif text-gold">4.7</p>
              <p className="text-[10px] uppercase tracking-widest opacity-50">86 Reviews</p>
            </div>
            <div className="h-12 w-[1px] bg-white/10" />
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all">
              Write a Review
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-10 rounded-[32px] hover:border-gold/30 transition-colors">
              <div className="flex text-gold mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg font-light leading-relaxed mb-8 italic">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-cream rounded-[60px] overflow-hidden flex flex-col lg:flex-row luxury-shadow">
          <div className="lg:w-1/2 p-12 md:p-20">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Get in Touch</span>
            <h2 className="text-5xl font-serif mb-10">Reserve Your <br /> <span className="italic">Moment.</span></h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold text-white flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Call Us Directly</p>
                  <a href="tel:07203819345" className="text-2xl font-serif hover:text-gold transition-colors">072038 19345</a>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold text-white flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Our Location</p>
                  <p className="text-lg font-light leading-relaxed">
                    Rajyash City @ Central Bopal, Ahmedabad, TRP Mall, 4001, Bopal - Ghuma Rd, Ahmedabad, Gujarat 380058
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold text-white flex items-center justify-center shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">WhatsApp Support</p>
                  <a href="https://wa.me/917203819345" className="text-lg font-light hover:text-gold transition-colors underline underline-offset-4">Chat with our concierge</a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-ink/5 flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.944415891343!2d72.4578533!3d23.025785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b7a4f4f4f4f%3A0x4f4f4f4f4f4f4f4f!2sTRP%20Mall!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full grayscale opacity-80"
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-cream pt-20 pb-10 border-t border-ink/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-10">
          <div className="text-center md:text-left">
            <span className="font-serif text-3xl tracking-widest font-bold text-gold">AVANTARA</span>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-50 mt-2">Luxury Spa & Wellness Sanctuary</p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-[11px] uppercase tracking-widest font-bold hover:text-gold">Privacy Policy</a>
            <a href="#" className="text-[11px] uppercase tracking-widest font-bold hover:text-gold">Terms of Service</a>
            <a href="#" className="text-[11px] uppercase tracking-widest font-bold hover:text-gold">Sitemap</a>
          </div>
        </div>
        <div className="text-center border-t border-ink/5 pt-10">
          <p className="text-[10px] uppercase tracking-widest opacity-40">
            © {new Date().getFullYear()} Avantara Spa Bopal. All rights reserved. Designed for excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating WhatsApp CTA */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/917203819345"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.a>
    </div>
  );
}
