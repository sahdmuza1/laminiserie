'use client';
import React, { useState, useEffect } from 'react';
import { ChevronDown, Instagram, Phone, Mail, MapPin, Star, Heart, ShoppingBag } from 'lucide-react';

const LandingPage = () => {
  const [isVisible, setIsVisible] = useState({});
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const miniDesserts = [
    { name: "Mini Éclairs", description: "Delicate choux pastry with vanilla cream", price: "$4.50" },
    { name: "Petit Macarons", description: "Classic French cookies in seasonal flavors", price: "$3.75" },
    { name: "Tiny Tarte Tatin", description: "Individual caramelized apple tarts", price: "$5.25" },
    { name: "Mini Mille-feuille", description: "Layered puff pastry with cream", price: "$4.95" },
    { name: "Petit Fours", description: "Bite-sized cakes with elegant glazing", price: "$3.50" },
    { name: "Mini Profiteroles", description: "Cream puffs with chocolate drizzle", price: "$4.25" }
  ];

  const dotPattern = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23EA8489' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E";

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center">
                <div className="w-5 h-3 bg-white rounded-t-full relative">
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-pink-500 rounded-full"></div>
                </div>
              </div>
              <span className="text-xl font-light tracking-wide">LA MINI SÉRIE</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-pink-500 transition-colors">About</a>
              <a href="#menu" className="text-gray-700 hover:text-pink-500 transition-colors">Menu</a>
              <a href="#gallery" className="text-gray-700 hover:text-pink-500 transition-colors">Gallery</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-500 transition-colors">Contact</a>
            </div>
            <ShoppingBag className="w-5 h-5 text-gray-700 hover:text-pink-500 cursor-pointer transition-colors" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-white overflow-hidden">
        <div 
          className="absolute inset-0 opacity-50"
          style={{ backgroundImage: `url("${dotPattern}")` }}
        ></div>
        
        <div className="text-center z-10 max-w-4xl mx-auto px-4">
          <div className="mb-8 animate-bounce">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center mx-auto shadow-2xl">
              <div className="w-16 h-12 bg-white rounded-t-full relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-500 rounded-full"></div>
                <div className="absolute bottom-2 left-2 right-2 h-1 bg-pink-200 rounded"></div>
                <div className="absolute bottom-4 left-3 right-3 h-1 bg-pink-100 rounded"></div>
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-light mb-6 text-gray-900 tracking-wider">
            LA MINI SÉRIE
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-4 font-light tracking-wide">
            PÂTISSERIE
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Delightful mini desserts crafted with French precision and modern design. 
            Each treat is an episode in a sweet series of mindful indulgence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-pink-500 text-white px-8 py-4 rounded-full hover:bg-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Explore Our Collection
            </button>
            <button className="border-2 border-pink-500 text-pink-500 px-8 py-4 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300">
              Visit Store
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse">
          <ChevronDown className="w-8 h-8 text-pink-400" />
        </div>
      </section>

      {/* Brand Story Section */}
      <section id="about" className="py-20 bg-white" data-animate>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-light mb-8 text-gray-900">Our Story</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                La Mini Série is a charming, modern patisserie that specializes in delightful mini desserts. 
                Inspired by the warmth of French bakeries and the precision of design, each treat is crafted 
                as an episode in a sweet series.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                We celebrate not just flavor, but the visual storytelling of cream, layers, and toppings. 
                Our goal is to create delightful moments through mindful indulgence—where every treat is 
                made with love, minimal waste, and a commitment to sustainable, joyful living.
              </p>
              <div className="flex items-center space-x-2 text-pink-500">
                <Heart className="w-5 h-5 fill-current" />
                <span className="font-medium">Made with love & minimal waste</span>
              </div>
            </div>
            
            <div className={`transition-all duration-1000 delay-300 ${isVisible.about ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-3xl shadow-xl">
                <div className="grid grid-cols-3 gap-6">
                  {[1,2,3,4,5,6].map((item) => (
                    <div key={item} className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow">
                      <div className="w-12 h-8 bg-gradient-to-br from-pink-400 to-pink-500 rounded-t-full mx-auto mb-2 relative">
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-pink-600 rounded-full"></div>
                      </div>
                      <div className="h-1 bg-pink-200 rounded mb-1"></div>
                      <div className="h-1 bg-pink-100 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-br from-pink-50 to-white" data-animate>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">Our Mini Collection</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each dessert is thoughtfully crafted in miniature form, perfect for 
              savoring without overindulgence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {miniDesserts.map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                  isVisible.menu ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-12 bg-gradient-to-br from-pink-400 to-pink-500 rounded-t-full mx-auto mb-4 relative">
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-pink-600 rounded-full"></div>
                  <div className="absolute bottom-1 left-2 right-2 h-1 bg-pink-200 rounded"></div>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-light text-pink-500">{item.price}</span>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">Visual Stories</h2>
            <p className="text-lg text-gray-600">
              Every treat tells a story through layers, textures, and artful presentation
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4,5,6,7,8].map((item, index) => (
              <div 
                key={index}
                className={`bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl aspect-square flex items-center justify-center hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                  isVisible.gallery ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-16 h-12 bg-white rounded-t-full relative shadow-lg">
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-pink-500 rounded-full"></div>
                  <div className="absolute bottom-2 left-2 right-2 h-1 bg-pink-300 rounded"></div>
                  <div className="absolute bottom-4 left-3 right-3 h-1 bg-pink-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-pink-50 to-white" data-animate>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">Visit Us</h2>
            <p className="text-lg text-gray-600">
              Experience our charming patisserie and indulge in moments of sweetness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-pink-500 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Location</h3>
                    <p className="text-gray-600">1600 Amphitheatre Parkway<br />Mountain View, CA 94043</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-pink-500 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Phone</h3>
                    <p className="text-gray-600">+44 20 7123 4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-pink-500 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Email</h3>
                    <p className="text-gray-600">hello@laminiserie.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Instagram className="w-6 h-6 text-pink-500 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Follow Us</h3>
                    <p className="text-gray-600">@la_mini_serie</p>
                    <p className="text-sm text-gray-500 mt-1">little bites, little smiles</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`transition-all duration-1000 delay-300 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-light mb-6 text-gray-900">Store Hours</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="text-gray-900">7:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="text-gray-900">8:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="text-gray-900">8:00 AM - 7:00 PM</span>
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-pink-50 rounded-2xl">
                  <p className="text-pink-700 text-center font-medium">
                    "Where every treat is made with love, minimal waste, and a commitment to joyful living"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center">
                <div className="w-5 h-3 bg-white rounded-t-full relative">
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-pink-500 rounded-full"></div>
                </div>
              </div>
              <span className="text-xl font-light tracking-wide">LA MINI SÉRIE</span>
            </div>
            <p className="text-gray-400 mb-6">Mindful indulgence, one mini dessert at a time</p>
            <div className="flex justify-center space-x-6">
              <Instagram className="w-6 h-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
              <Mail className="w-6 h-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
              <Phone className="w-6 h-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
              © 2024 La Mini Série. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;