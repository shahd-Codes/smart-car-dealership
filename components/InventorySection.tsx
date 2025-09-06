import React, { useState } from 'react';
import { CARS_DATA } from '../constants';
import CarCard from './CarCard';

interface InventorySectionProps {
  onSelectCar: (carId: number) => void;
}

const InventorySection: React.FC<InventorySectionProps> = ({ onSelectCar }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredCars = CARS_DATA.filter(car =>
    car.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="inventory" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Our Inventory</h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4"></div>
        </div>
        
        <div className="mb-12 max-w-2xl mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search for a car (e.g., Porsche)..."
            className="w-full p-4 bg-gray-700 text-white rounded-lg border-2 border-gray-600 focus:border-cyan-500 focus:ring-cyan-500 transition duration-300 placeholder-gray-400"
          />
        </div>

        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} onSelectCar={onSelectCar} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 text-xl py-10">
            <p>No cars match your search.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default InventorySection;