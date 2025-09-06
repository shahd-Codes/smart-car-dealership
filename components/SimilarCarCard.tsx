import React from 'react';
import { Car } from '../types';

interface SimilarCarCardProps {
  car: Car;
  onSelectCar: (carId: number) => void;
}

const SimilarCarCard: React.FC<SimilarCarCardProps> = ({ car, onSelectCar }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 group">
      <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-48 object-cover" />
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-white mb-1">{car.make} {car.model}</h3>
        <p className="text-cyan-400 text-lg font-semibold mb-4">${car.price.toLocaleString()}</p>
        <button 
          onClick={() => onSelectCar(car.id)}
          className="w-full bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-500 hover:text-gray-900 transition-colors duration-300">
          View Details
        </button>
      </div>
    </div>
  );
};

export default SimilarCarCard;
