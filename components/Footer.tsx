import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="container mx-auto px-6 py-8 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Luxury Car Showroom. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;