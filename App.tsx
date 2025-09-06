import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InventorySection from './components/InventorySection';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import CarDetailsPage from './components/CarDetailsPage';
import { CARS_DATA } from './constants';
import { Car } from './types';

const App: React.FC = () => {
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);

  const handleSelectCar = (carId: number) => {
    setSelectedCarId(carId);
    window.scrollTo(0, 0); // Scroll to top on page change
  };

  const handleGoBack = () => {
    setSelectedCarId(null);
  };

  const selectedCar = CARS_DATA.find(car => car.id === selectedCarId);

  if (selectedCar) {
    return <CarDetailsPage car={selectedCar} onBack={handleGoBack} onSelectCar={handleSelectCar} />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        <Hero />
        <InventorySection onSelectCar={handleSelectCar} />
        <AIAssistant />
      </main>
      <Footer />
    </div>
  );
};

export default App;