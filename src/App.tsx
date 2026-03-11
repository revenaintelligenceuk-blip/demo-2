/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Coffee, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter,
  ChevronRight,
  Star,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Menu', href: '#menu' },
    { name: 'Our Story', href: '#about' },
    { name: 'The Space', href: '#atmosphere' },
    { name: 'Visit Us', href: '#location' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-cream'}`}>
          Noivelle Co.
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:opacity-100 ${scrolled ? 'text-navy/70 hover:text-navy' : 'text-cream/80 hover:text-cream'}`}
            >
              {link.name}
            </a>
          ))}
          <button className={`px-6 py-2 rounded-full text-sm font-medium transition-all shadow-md ${scrolled ? 'bg-navy text-cream hover:bg-navy-light' : 'bg-cream text-navy hover:bg-white'}`}>
            Order Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden transition-colors ${scrolled ? 'text-navy' : 'text-cream'}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream border-t border-beige shadow-xl md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-serif text-navy"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-navy text-cream w-full py-3 rounded-xl font-medium">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          alt="Cozy coffee shop" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/30 backdrop-brightness-75"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl text-cream mb-6 leading-tight">
            Noivelle Co.
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 font-light mb-10 max-w-2xl mx-auto">
            Craft Coffee. Calm Space. Perfect Moments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu" 
              className="w-full sm:w-auto bg-cream text-navy px-10 py-4 rounded-full font-medium hover:scale-105 transition-transform shadow-lg"
            >
              View Menu
            </a>
            <a 
              href="#location" 
              className="w-full sm:w-auto border border-cream/50 backdrop-blur-sm text-cream px-10 py-4 rounded-full font-medium hover:bg-cream/10 transition-all"
            >
              Visit Us
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/70"
      >
        <div className="w-px h-12 bg-cream/30 mx-auto"></div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000" 
                alt="Barista crafting coffee" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-beige rounded-3xl -z-10 hidden md:block"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-medium uppercase tracking-widest text-navy-light mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Where every cup tells a story of patience.
            </h2>
            <p className="text-lg text-navy/70 mb-8 leading-relaxed">
              We believe coffee should slow life down. Our beans are ethically sourced from small-batch farmers and every cup is crafted with obsessive care.
            </p>
            <p className="text-lg text-navy/70 mb-10 leading-relaxed">
              Founded in 2024, Noivelle Co. was born from a desire to create a sanctuary in the city—a place where the aroma of freshly ground beans meets the quiet hum of conversation.
            </p>
            <button className="group flex items-center gap-2 text-navy font-semibold">
              Learn more about our process
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const drinks = [
    {
      name: 'Espresso',
      description: 'Rich, concentrated shot of our signature blend.',
      price: '$3.50',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=500'
    },
    {
      name: 'Cappuccino',
      description: 'Perfect balance of espresso, steamed milk, and foam.',
      price: '$4.50',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=500'
    },
    {
      name: 'Latte',
      description: 'Smooth espresso with velvety steamed milk.',
      price: '$4.75',
      image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=500'
    },
    {
      name: 'Matcha Latte',
      description: 'Ceremonial grade matcha with creamy milk.',
      price: '$5.25',
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=500'
    },
    {
      name: 'Cold Brew',
      description: 'Steeped for 18 hours for a smooth, bold finish.',
      price: '$5.00',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=500'
    },
    {
      name: 'Flat White',
      description: 'Micro-foam poured over a double ristretto.',
      price: '$4.50',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=500'
    }
  ];

  return (
    <section id="menu" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium uppercase tracking-widest text-navy-light mb-4 block">The Collection</span>
          <h2 className="text-4xl md:text-5xl">Featured Menu</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {drinks.map((drink, index) => (
            <motion.div
              key={drink.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-cream rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={drink.image} 
                  alt={drink.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-serif">{drink.name}</h3>
                  <span className="font-medium text-navy-light">{drink.price}</span>
                </div>
                <p className="text-navy/60 text-sm leading-relaxed">
                  {drink.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="border-b-2 border-navy pb-1 font-semibold hover:text-navy-light hover:border-navy-light transition-colors">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

const Atmosphere = () => {
  const images = [
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1497933321188-941f9ad36b12?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1521017432531-fbd92d744264?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1559925393-8be0ec41b50d?auto=format&fit=crop&q=80&w=1000",
  ];

  return (
    <section id="atmosphere" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium uppercase tracking-widest text-navy-light mb-4 block">Atmosphere</span>
          <h2 className="text-4xl md:text-5xl">Our Space</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <img 
                src={img} 
                alt={`Café atmosphere ${i + 1}`} 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      text: "The best coffee in the city. Beautiful space and amazing pastries. I come here every morning for my ritual.",
      author: "Sarah Jenkins",
      role: "Local Artist"
    },
    {
      text: "A true sanctuary. The attention to detail in their pour-overs is unmatched. The minimalist design is so calming.",
      author: "David Chen",
      role: "Architect"
    },
    {
      text: "Noivelle Co. isn't just a coffee shop, it's an experience. The Matcha Latte is the best I've ever had.",
      author: "Elena Rodriguez",
      role: "Food Critic"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-navy text-cream overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex justify-center mb-8">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={20} fill="#F5F1E8" className="text-cream" />
          ))}
        </div>
        
        <div className="relative h-64 md:h-48">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <p className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                "{reviews[current].text}"
              </p>
              <div>
                <p className="font-semibold tracking-wide uppercase text-sm">{reviews[current].author}</p>
                <p className="text-cream/60 text-xs mt-1">{reviews[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {reviews.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${current === i ? 'bg-cream w-8' : 'bg-cream/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-beige rounded-3xl overflow-hidden min-h-[400px] relative shadow-inner"
          >
            <div className="absolute inset-0 flex items-center justify-center flex-col text-navy/40">
              <MapPin size={48} className="mb-4" />
              <p className="font-medium">Interactive Map Placeholder</p>
            </div>
            {/* Simulated map texture */}
            <div className="w-full h-full opacity-20 grayscale" style={{ backgroundImage: 'radial-gradient(#0E1F3D 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl mb-10">Find Us</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-beige flex items-center justify-center text-navy shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 uppercase tracking-widest text-xs">Opening Hours</h4>
                  <p className="text-navy/70">Mon — Fri: 07:00 - 19:00</p>
                  <p className="text-navy/70">Sat — Sun: 08:00 - 18:00</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-beige flex items-center justify-center text-navy shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 uppercase tracking-widest text-xs">Address</h4>
                  <p className="text-navy/70">124 Minimalist Avenue</p>
                  <p className="text-navy/70">Design District, NY 10012</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-beige flex items-center justify-center text-navy shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 uppercase tracking-widest text-xs">Contact</h4>
                  <p className="text-navy/70">+1 (555) 012-3456</p>
                  <p className="text-navy/70">hello@noivelle.co</p>
                </div>
              </div>
            </div>

            <button className="mt-12 bg-navy text-cream px-10 py-4 rounded-full font-medium hover:bg-navy-light transition-all shadow-lg self-start flex items-center gap-2">
              Get Directions
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-beige pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif mb-6">Noivelle Co.</h3>
            <p className="text-navy/60 max-w-sm leading-relaxed mb-8">
              Crafting moments of calm through the art of coffee. Join us in our pursuit of the perfect cup.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-navy/10 flex items-center justify-center hover:bg-navy hover:text-cream transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-navy/10 flex items-center justify-center hover:bg-navy hover:text-cream transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-navy/10 flex items-center justify-center hover:bg-navy hover:text-cream transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-navy/60 text-sm">
              <li><a href="#menu" className="hover:text-navy transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-navy transition-colors">Our Story</a></li>
              <li><a href="#atmosphere" className="hover:text-navy transition-colors">Atmosphere</a></li>
              <li><a href="#location" className="hover:text-navy transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-navy/60 text-sm mb-4">Join our community for brewing tips and events.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-cream border border-navy/10 rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:border-navy transition-colors"
              />
              <button className="bg-navy text-cream p-2 rounded-full hover:bg-navy-light transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-navy/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-navy/40 uppercase tracking-widest">
          <p>© 2024 Noivelle Co. Coffee Roasters. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-navy transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-navy transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Atmosphere />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
