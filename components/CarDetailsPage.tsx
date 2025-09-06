import React, { useState } from 'react';
import { Car } from '../types';
import { CARS_DATA } from '../constants';
import SimilarCarCard from './SimilarCarCard';

// Icons for details section
const SpeedometerIcon: React.FC<{className?: string}> = ({className}) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.5 14.5L11 13V7h1.5v5.25l2 1.75-1 1.5z"/></svg>);
const GasStationIcon: React.FC<{className?: string}> = ({className}) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C8.69 3 6 5.69 6 9c0 2.22 1.21 4.15 3 5.19V19c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-4.81c1.79-1.04 3-2.97 3-5.19 0-3.31-2.69-6-6-6zm-3.5 6c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5c0 .95-.38 1.81-1 2.47V15H9.5v-2.53c-.62-.66-1-1.52-1-2.47z"/></svg>);
const CogIcon: React.FC<{className?: string}> = ({className}) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19.44 12.99l-1.39-2.42c-.2-.34-.54-.57-.93-.57H6.88c-.39 0-.73.23-.93.57l-1.39 2.42c-.2.34-.2.77 0 1.11l1.39 2.42c.2.34.54.57.93.57h10.24c.39 0 .73-.23.93-.57l1.39-2.42c.2-.34.2-.77 0-1.11zM12 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>);
const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>);
const EngineIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M7 14H5v3h2v-3zm12 0h-2v3h2v-3z" opacity=".3"/><path d="M19 8H5c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2zm-2 9H7v-3H5v-2h2v-3h10v3h2v2h-2v3z"/></svg>);
const HorsepowerIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9V7h2v10zm4 0h-2V7h2v10z"/></svg>);
const ColorIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4c-.83 0-1.5-.67-1.5-1.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>);
const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>);

interface CarDetailsPageProps {
  car: Car;
  onBack: () => void;
  onSelectCar: (carId: number) => void;
}

const CarDetailsPage: React.FC<CarDetailsPageProps> = ({ car, onBack, onSelectCar }) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const subject = `Inquiry about purchasing: ${car.make} ${car.model}`;
  const mailtoLink = `mailto:sales@luxurycars.com?subject=${encodeURIComponent(subject)}`;

  const handleBackClick = () => setShowConfirmModal(true);
  const handleConfirm = () => onBack();
  const handleCancel = () => setShowConfirmModal(false);

  const findSimilarCars = () => {
    // Find up to 3 cars of the same make, excluding the current one
    let similar = CARS_DATA.filter(c => c.make === car.make && c.id !== car.id);
    if (similar.length < 3) {
      // If not enough, add cars in a similar price range
      const priceSimilar = CARS_DATA.filter(c => 
        c.id !== car.id && c.make !== car.make && Math.abs(c.price - car.price) < 20000
      );
      similar = [...similar, ...priceSimilar];
    }
    // Remove duplicates and limit to 3
    return [...new Map(similar.map(item => [item.id, item])).values()].slice(0, 3);
  };
  
  const similarCars = findSimilarCars();

  return (
    <div className="min-h-screen bg-gray-900 text-white animate-fade-in">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={handleBackClick}
          className="mb-8 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to Inventory
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-auto object-cover rounded-lg shadow-2xl shadow-cyan-500/20" />
          </div>
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">{car.make} {car.model}</h1>
            <p className="text-2xl font-semibold text-cyan-400 mb-6">${car.price.toLocaleString()}</p>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-lg mb-6">
                <div className="flex items-center gap-3"><CalendarIcon className="h-6 w-6 text-cyan-400"/><span>{car.year}</span></div>
                <div className="flex items-center gap-3"><SpeedometerIcon className="h-6 w-6 text-cyan-400"/><span>{car.mileage.toLocaleString()} km</span></div>
                <div className="flex items-center gap-3"><GasStationIcon className="h-6 w-6 text-cyan-400"/><span>{car.fuelType}</span></div>
                <div className="flex items-center gap-3"><CogIcon className="h-6 w-6 text-cyan-400"/><span>{car.transmission}</span></div>
            </div>

            <a href={mailtoLink} className="w-full block text-center bg-cyan-500 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-cyan-400 transition-colors duration-300 text-lg">
              Contact Us to Purchase
            </a>
          </div>
        </div>

        {/* Detailed Specs & Features */}
        <div className="bg-gray-800 rounded-lg p-8 mt-12">
            <h2 className="text-3xl font-bold text-white mb-6">Detailed Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Specs */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3"><EngineIcon className="h-7 w-7 text-cyan-400"/><span className='text-gray-400'>Engine: <strong className="text-white">{car.engine}</strong></span></div>
                    <div className="flex items-center gap-3"><HorsepowerIcon className="h-7 w-7 text-cyan-400"/><span className='text-gray-400'>Horsepower: <strong className="text-white">{car.horsepower} hp</strong></span></div>
                    <div className="flex items-center gap-3"><ColorIcon className="h-7 w-7 text-cyan-400"/><span className='text-gray-400'>Exterior: <strong className="text-white">{car.exteriorColor}</strong></span></div>
                    <div className="flex items-center gap-3"><ColorIcon className="h-7 w-7 text-cyan-400"/><span className='text-gray-400'>Interior: <strong className="text-white">{car.interiorColor}</strong></span></div>
                </div>
                {/* Features */}
                <div className="lg:col-span-2">
                    <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
                    <ul className="space-y-3">
                        {car.features.map((feature, index) => (
                           <li key={index} className="flex items-start gap-3">
                               <CheckIcon className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-1" />
                               <span className="text-gray-300">{feature}</span>
                           </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        {/* Similar Cars Section */}
        {similarCars.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarCars.map(similarCar => (
                <SimilarCarCard key={similarCar.id} car={similarCar} onSelectCar={onSelectCar} />
              ))}
            </div>
          </div>
        )}
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in-fast">
          <div className="bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full text-center" style={{ animation: 'zoom-in 0.3s' }}>
            <h3 className="text-2xl font-bold text-white mb-4">Confirm</h3>
            <p className="text-gray-300 mb-8 text-lg">Are you sure you want to leave the details page?</p>
            <div className="flex justify-center gap-4">
              <button onClick={handleCancel} className="px-8 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 transition-colors duration-300">No</button>
              <button onClick={handleConfirm} className="px-8 py-2 bg-cyan-500 text-gray-900 font-bold rounded-lg hover:bg-cyan-400 transition-colors duration-300">Yes</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        @keyframes fade-in-fast { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in-fast { animation: fade-in-fast 0.3s ease-out forwards; }
        @keyframes zoom-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
};

export default CarDetailsPage;
