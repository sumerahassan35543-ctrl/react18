import About from './About';
import Services from './Services';
import Contact from './Contact';

const Home = () => {
  return (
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
  );
};

export default Home;