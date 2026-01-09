import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-pink-500">Glam & Glow</h2>
            <p className="text-gray-400 leading-relaxed">
              Your premier destination for luxury beauty treatments and professional salon services since 2014.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'YT'].map((social) => (
                <div key={social} className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 transition-all cursor-pointer">
                  <span className="text-xs font-bold">{social}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              {['Home', 'About Us', 'Services', 'Our Blog', 'Contact'].map((item) => (
                <li key={item} className="hover:text-pink-500 cursor-pointer transition-colors">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Hair Styling</li>
              <li>Makeup Artistry</li>
              <li>Facial & Skin Care</li>
              <li>Nail Studio</li>
              <li>Bridal Packages</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get latest beauty tips and offers.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-gray-800 border border-gray-700 p-3 rounded-xl focus:outline-none focus:border-pink-500"
              />
              <button className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-xl transition-all">
                Subscribe
              </button>
            </div>
          </div>

        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2026 Glam & Glow Salon. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;