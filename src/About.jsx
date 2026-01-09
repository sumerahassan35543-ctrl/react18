import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="relative w-full md:w-1/2">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-pink-200 rounded-2xl z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800" 
              alt="Our Salon" 
              className="relative z-10 w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-pink-600 text-white p-6 rounded-2xl shadow-xl z-20 text-center">
              <span className="block text-3xl font-bold">10+</span>
              <span className="text-xs uppercase tracking-wider font-semibold">Years of <br/> Excellence</span>
            </div>
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h4 className="text-pink-600 font-bold uppercase tracking-widest text-sm mb-4">Since 2014</h4>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-6 leading-tight">
              Where Beauty Meets <br/> <span className="text-pink-600">Sophistication</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              At Glam & Glow, we believe that beauty is not just about looking good, but feeling confident and empowered. Our expert stylists are dedicated to providing you with a personalized experience that brings out your natural radiance.
            </p>
                <div className="space-y-4 mb-10 text-left inline-block md:block">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                <span className="text-gray-700 font-medium">Certified Professional Stylists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                <span className="text-gray-700 font-medium">Premium Organic Products</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                <span className="text-gray-700 font-medium">Relaxing & Luxury Environment</span>
              </div>
            </div>
            <button className="border-2 border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300">
              Read Our Full Story
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;