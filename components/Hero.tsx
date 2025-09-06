import React, { useState, useEffect } from 'react';
import { CARS_DATA } from '../constants';

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = CARS_DATA.map(car => car.imageUrl);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, [images.length]);

  return (
    <section id="home" className="relative h-[60vh] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Slideshow */}
      {images.map((imageUrl, index) => (
         <div
            key={index}
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out"
            style={{
                backgroundImage: `url('${imageUrl}')`,
                opacity: index === currentIndex ? 1 : 0,
                zIndex: 0,
            }}
        />
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Content */}
      <div className="relative z-10 p-8">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
          Find Your Dream Car
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Browse our curated selection of new and luxury vehicles.
        </p>
      </div>

      <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
      `}</style>
    </section>
  );
};

export default Hero;
