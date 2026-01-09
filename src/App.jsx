import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Blog from './Blog';
import About from './About';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen relative bg-gradient-to-r from-pink-200 to-purple-200"> 
            <nav className='fixed top-0 left-0 w-full z-[100] flex justify-between items-center p-4 px-6 bg-white/40 backdrop-blur-md border-b border-white/20 shadow-sm'>
        <h1 className='font-bold text-gray-800 font-serif text-xl md:text-2xl'>Glam & Glow</h1>
                <div className='hidden md:flex items-center gap-8 font-semibold text-gray-700'>
          <Link to="/" className='hover:text-pink-600 uppercase text-xs tracking-widest'>Home</Link>
          <Link to="/blog" className='hover:text-pink-600 uppercase text-xs tracking-widest'>Blog</Link>
          <Link to="/about" className='hover:text-pink-600 uppercase text-xs tracking-widest'>About</Link>
          <Link to="/services" className='hover:text-pink-600 uppercase text-xs tracking-widest'>Services</Link>
          <Link to="/contact" className='hover:text-pink-600 uppercase text-xs tracking-widest'>Contact</Link>
        </div>

        <div className='flex items-center gap-4'>
          <button onClick={() => setIsOpen(!isOpen)} className='md:hidden text-gray-800 font-bold bg-white/50 px-3 py-1 rounded-md'>
            {isOpen ? '✕' : '☰'}
          </button>
          <button className='font-bold text-white bg-pink-600 px-6 py-2 rounded-full text-sm shadow-md'>Book Now</button>
        </div>
      </nav>

     
      <Routes>
        <Route path="/" element={
          <>
            <div className="relative pt-[70px] w-full flex items-center justify-center md:justify-end overflow-hidden h-screen">
                <div className="absolute inset-0 z-0">
                  <img src="hero.jpg" className="w-full h-full object-cover object-center" alt="Background" />
                  <div className="absolute inset-0 bg-white/40 md:bg-transparent transition-all"></div>
                </div>
                <div className="relative z-10 w-full md:w-[55%] flex flex-col items-center md:items-end text-center md:text-right px-6 md:pr-16 lg:pr-24">
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 mb-4 leading-tight"> 
                    Your Beauty, <br className="hidden md:block" /> Our Mission 
                  </h1>
                  <p className="text-gray-800 md:text-gray-700 max-w-sm md:max-w-md text-lg md:text-xl mb-8 font-medium leading-relaxed">
                    Experience the best salon services in town with our expert team.
                  </p>
                  <button className="bg-pink-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-pink-700 transition-all transform hover:scale-105 active:scale-95">
                    Book Appointment
                  </button>
                </div>
            </div>
            <About />
            <Services />
            <Contact />
          </>
        } />

        <Route path="/blog" element={<div className="pt-24"><Blog /></div>} />
        <Route path="/about" element={<div className="pt-24"><About /></div>} />
        <Route path="/services" element={<div className="pt-24"><Services /></div>} />
        <Route path="/contact" element={<div className="pt-24"><Contact /></div>} />

      </Routes>

      <Footer />
    </div>
  )
}

export default App