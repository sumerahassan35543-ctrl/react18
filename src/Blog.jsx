import React from 'react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      category: "Skincare",
      title: "5 Simple Steps to Get a Radiant Summer Glow",
      desc: "Discover the secret routine that top models use to keep their skin hydrated.",
      date: "Jan 24, 2026",
      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=500"
    },
    {
      id: 2,
      category: "Hair Care",
      title: "How to Choose the Perfect Hair Color",
      desc: "Choosing the right shade can be tricky. Our experts break it down for you.",
      date: "Feb 02, 2026",
      img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=500"
    },
    {
      id: 3,
      category: "Makeup",
      title: "Top 10 Makeup Essentials for 2026",
      desc: "From primer to setting spray, here are the absolute must-haves.",
      date: "Feb 15, 2026",
      img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=500"
    }
  ];

  return (
    <section className="py-20 bg-pink-50/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800">Latest Blogs</h2>
          <button className="text-pink-600 font-bold border-b-2 border-pink-600">All Posts</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="h-60 overflow-hidden">
                <img src={post.img} className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" alt={post.title} />
              </div>
              <div className="p-6">
                <span className="text-pink-500 text-xs font-bold uppercase">{post.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3 leading-tight">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{post.desc}</p>
                <div className="text-gray-400 text-xs">{post.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;