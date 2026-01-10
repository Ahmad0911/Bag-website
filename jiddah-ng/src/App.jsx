import React, { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Instagram, MessageCircle, CheckCircle, Sparkles, Heart, Star, Award, Shield } from 'lucide-react';

export default function JiddahLanding() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const collections = [
     { name: 'Weekend Shoulder', price: '₦15,000', image: '/BagSample4.PNG', description: 'Casual yet chic' },
    { name: 'Elegance Collection', price: '₦10,000', image: '/BagSample1.PNG', description: 'Perfect for formal occasions' },
    { name: 'Classic Tote', price: '₦18,000', image: '/BagSample2.PNG', description: 'Everyday sophistication' },
    { name: 'Evening Clutch', price: '₦15,000', image: '/BagSample3.PNG', description: 'Night-out essential' },

  ];

  const gallery = [
    '/BagSample4.PNG',
    '/BagSample1.PNG',
    '/BagSample2.PNG',
    '/BagSample3.PNG',
    
  ];

  const testimonials = [
    { name: 'Amina K.', text: 'Absolutely love my bag! The quality is exceptional and it goes with everything.', rating: 5 },
    { name: 'Blessing O.', text: 'Beautiful craftsmanship. I get compliments everywhere I go!', rating: 5 },
    { name: 'Chioma N.', text: 'Worth every naira. These bags are made to last!', rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="text-rose-500" size={32} />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
                JIDDAH_NG
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-rose-500 transition">About</a>
              <a href="#collections" className="text-gray-700 hover:text-rose-500 transition">Collections</a>
              <a href="#gallery" className="text-gray-700 hover:text-rose-500 transition">Gallery</a>
              <a href="#testimonials" className="text-gray-700 hover:text-rose-500 transition">Reviews</a>
              <a href="#contact" className="text-gray-700 hover:text-rose-500 transition">Contact</a>
            </div>
            <div className="flex items-center space-x-4">
              <a href="https://instagram.com/jiddah_ng" target="_blank" rel="noopener noreferrer" 
                 className="text-gray-700 hover:text-rose-500 transition">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer"
                 className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition transform hover:scale-105">
                Order Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100/50 to-purple-100/50"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center space-x-2 text-rose-500">
                <Sparkles size={20} />
                <span className="text-sm font-semibold tracking-wide">PREMIUM NIGERIAN BAGS</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Elegance in Every
                <span className="bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent"> Stitch</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Handcrafted luxury bags that blend Nigerian artistry with timeless sophistication. Each piece tells a story of craftsmanship and beauty.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <Shield className="text-rose-500" size={20} />
                  <span>Quality Guaranteed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="text-rose-500" size={20} />
                  <span>Handcrafted</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer"
                   className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition transform hover:scale-105 flex items-center space-x-2">
                  <MessageCircle size={20} />
                  <span>Order via WhatsApp</span>
                </a>
                <a href="#collections"
                   className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition border-2 border-gray-200">
                  View Collections
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <img 
                src="/BagSample2.PNG"
                alt="Featured Bag"
                className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              About <span className="bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">JIDDAH_NG</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Where Nigerian craftsmanship meets contemporary elegance
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Our Mission</h3>
              <p className="text-gray-600">
                To empower women with bags that combine style, functionality, and Nigerian heritage. Every piece celebrates the modern African woman.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-rose-50 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Craftsmanship</h3>
              <p className="text-gray-600">
                Each bag is meticulously handcrafted by skilled Nigerian artisans using traditional techniques passed down through generations.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-xl transition">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Quality Materials</h3>
              <p className="text-gray-600">
                Premium leather and fabrics sourced ethically, ensuring durability and comfort that lasts for years to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="py-20 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collections</h2>
            <p className="text-xl text-gray-600">Discover our handpicked selection of luxury bags</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {collections.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{item.description}</p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent mb-4">
                    {item.price}
                  </p>
                  <a href={`https://wa.me/2348075837408?text=I'm interested in the ${item.name}`} target="_blank" rel="noopener noreferrer"
                     className="block text-center bg-gradient-to-r from-rose-500 to-purple-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition">
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Gallery Showcase</h2>
            <p className="text-xl text-gray-600">Browse our stunning collection</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((img, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-2xl group cursor-pointer">
                <img 
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-rose-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Don't just take our word for it</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-gray-900">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose JIDDAH_NG?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Handmade Excellence</h3>
              <p className="text-gray-600">Every bag is carefully crafted by hand, ensuring attention to detail and unique character.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">🇳🇬</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Proudly Nigerian</h3>
              <p className="text-gray-600">Supporting local artisans and showcasing the best of Nigerian craftsmanship to the world.</p>
            </div>
            <div className="bg-gradient-to-br from-rose-50 to-purple-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Built to Last</h3>
              <p className="text-gray-600">Premium materials and expert construction mean your bag will be a companion for years.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Get in Touch</h2>
          <p className="text-xl text-gray-600 mb-12">Ready to own a piece of luxury? Reach out to us today!</p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer"
               className="bg-gradient-to-br from-green-400 to-green-600 text-white p-8 rounded-2xl hover:shadow-xl transition transform hover:scale-105">
              <MessageCircle className="mx-auto mb-4" size={40} />
              <div className="font-bold text-lg mb-2">WhatsApp</div>
              <div>08075837408</div>
            </a>
            
            <a href="tel:+2349168821988"
               className="bg-gradient-to-br from-rose-500 to-purple-600 text-white p-8 rounded-2xl hover:shadow-xl transition transform hover:scale-105">
              <Phone className="mx-auto mb-4" size={40} />
              <div className="font-bold text-lg mb-2">Call Us</div>
              <div>09168821988</div>
            </a>
            
            <a href="https://instagram.com/jiddah_ng" target="_blank" rel="noopener noreferrer"
               className="bg-gradient-to-br from-pink-500 to-rose-600 text-white p-8 rounded-2xl hover:shadow-xl transition transform hover:scale-105">
              <Instagram className="mx-auto mb-4" size={40} />
              <div className="font-bold text-lg mb-2">Instagram</div>
              <div>@jiddah_ng</div>
            </a>
          </div>

          <div className="bg-gradient-to-r from-rose-500 to-purple-600 text-white p-12 rounded-3xl shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Ready to Shop?</h3>
            <p className="text-xl mb-6">Visit our Instagram or message us on WhatsApp to place your order</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://instagram.com/jiddah_ng" target="_blank" rel="noopener noreferrer"
                 className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition transform hover:scale-105">
                Shop on Instagram
              </a>
              <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer"
                 className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition transform hover:scale-105 border-2 border-white/50">
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <ShoppingBag className="text-rose-500" size={32} />
            <span className="text-2xl font-bold">JIDDAH_NG</span>
          </div>
          <p className="text-gray-400 mb-6">Crafting elegance, one bag at a time</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="https://instagram.com/jiddah_ng" target="_blank" rel="noopener noreferrer" className="hover:text-rose-500 transition">
              <Instagram size={24} />
            </a>
            <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer" className="hover:text-rose-500 transition">
              <MessageCircle size={24} />
            </a>
            <a href="tel:+2349168821988" className="hover:text-rose-500 transition">
              <Phone size={24} />
            </a>
          </div>
          <p className="text-sm text-gray-500">© 2024 JIDDAH_NG. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/2348075837408" target="_blank" rel="noopener noreferrer"
         className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-50 animate-bounce">
        <MessageCircle size={28} />
      </a>
    </div>
  );
}