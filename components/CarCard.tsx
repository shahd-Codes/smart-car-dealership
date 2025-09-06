import React from 'react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onSelectCar: (carId: number) => void;
}

const SpeedometerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.5 14.5L11 13V7h1.5v5.25l2 1.75-1 1.5z"/>
    </svg>
);
const GasStationIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C8.69 3 6 5.69 6 9c0 2.22 1.21 4.15 3 5.19V19c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-4.81c1.79-1.04 3-2.97 3-5.19 0-3.31-2.69-6-6-6zm-3.5 6c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5c0 .95-.38 1.81-1 2.47V15H9.5v-2.53c-.62-.66-1-1.52-1-2.47z"/>
    </svg>
);
const CogIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.44 12.99l-1.39-2.42c-.2-.34-.54-.57-.93-.57H6.88c-.39 0-.73.23-.93.57l-1.39 2.42c-.2.34-.2.77 0 1.11l1.39 2.42c.2.34.54.57.93.57h10.24c.39 0 .73-.23.93-.57l1.39-2.42c.2-.34.2-.77 0-1.11zM12 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
    </svg>
);
const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
);


const CarCard: React.FC<CarCardProps> = ({ car, onSelectCar }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 group">
      <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{car.make} {car.model}</h3>
        <p className="text-cyan-400 text-xl font-semibold mb-4">${car.price.toLocaleString()}</p>
        
        <div className="grid grid-cols-4 gap-2 text-center text-gray-400 mb-4">
            <div className="flex flex-col items-center">
                <CalendarIcon className="h-6 w-6 mb-1 text-cyan-400"/>
                <span className="text-sm">{car.year}</span>
            </div>
            <div className="flex flex-col items-center">
                <SpeedometerIcon className="h-6 w-6 mb-1 text-cyan-400"/>
                <span className="text-sm">{car.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex flex-col items-center">
                <GasStationIcon className="h-6 w-6 mb-1 text-cyan-400"/>
                <span className="text-sm">{car.fuelType}</span>
            </div>
             <div className="flex flex-col items-center">
                <CogIcon className="h-6 w-6 mb-1 text-cyan-400"/>
                <span className="text-sm">{car.transmission}</span>
            </div>
        </div>
        
        <button 
          onClick={() => onSelectCar(car.id)}
          className="w-full mt-2 bg-cyan-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-cyan-400 transition-colors duration-300 group-hover:bg-cyan-400">
          View Details
        </button>
      </div>
    </div>
  );
};

export default CarCard;