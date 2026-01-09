import React from 'react';

const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h4 className="text-pink-600 font-bold uppercase tracking-widest text-sm mb-2">Get In Touch</h4>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800">Contact Us</h2>
          <div className="w-20 h-1 bg-pink-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-pink-50/50 rounded-[3rem] overflow-hidden shadow-xl border border-white">
                    <div className="w-full lg:w-1/3 bg-pink-600 p-10 md:p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-pink-100 mb-10">Fill out the form and our team will get back to you within 24 hours.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-xs uppercase text-pink-200">Phone</p>
                    <p className="font-bold">+971 56 109 4682</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-xs uppercase text-pink-200">Email</p>
                    <p className="font-bold">admin@codewithsumera.dev</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-xs uppercase text-pink-200">Address</p>
                    <p className="font-bold">Sharjah, Dubai</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-12">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 cursor-pointer transition-all">FB</div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 cursor-pointer transition-all">IG</div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 cursor-pointer transition-all">TW</div>
            </div>
          </div>
          <div className="w-full lg:w-2/3 p-10 md:p-12 bg-white">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-sm font-bold text-gray-700 mb-2 uppercase">Full Name</label>
                <input type="text" placeholder="Your Name" className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-pink-500 transition-all" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-bold text-gray-700 mb-2 uppercase">Email Address</label>
                <input type="email" placeholder="Email" className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-pink-500 transition-all" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-bold text-gray-700 mb-2 uppercase">Message</label>
                <textarea rows="4" placeholder="How can we help you?" className="bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-pink-500 transition-all"></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="w-full md:w-max bg-pink-600 text-white px-12 py-4 rounded-xl font-bold hover:bg-pink-700 shadow-lg shadow-pink-200 transition-all active:scale-95">
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;