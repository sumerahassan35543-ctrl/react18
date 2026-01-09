import React from 'react';

const Services = () => {
 const serviceList = [
    {
      title: "Hair Styling",
      price: "$25 - $80",
      desc: "Custom cuts, blowouts, and luxury hair coloring services.",
      img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=500"
    },
    {
      title: "Makeup Artistry",
      price: "$50 - $150",
      desc: "Professional bridal, party, and editorial makeup looks.",
      img: "https://images.pexels.com/photos/2080527/pexels-photo-2080527.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      title: "Skin Care",
      price: "$40 - $120",
      desc: "Organic facials, deep cleansing, and anti-aging treatments.",
      img: "https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      title: "Nail Care",
      price: "$20 - $60",
      desc: "Luxury manicures, pedicures, and artistic nail extensions.",
     
      img: "https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-pink-600 font-bold uppercase tracking-widest text-xs mb-2">What We Offer</h4>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800">Our Premium Services</h2>
          <div className="w-20 h-1 bg-pink-600 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceList.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={service.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={service.title} 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-pink-600 font-bold text-sm">
                  {service.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <button className="w-full py-3 border-2 border-pink-600 text-pink-600 font-bold rounded-xl hover:bg-pink-600 hover:text-white transition-all duration-300">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;