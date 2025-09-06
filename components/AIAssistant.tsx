import React, { useState } from 'react';
import { getCarRecommendation } from '../services/geminiService';
import { CARS_DATA } from '../constants';

const AIAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetRecommendation = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description of the car you are looking for.');
      return;
    }

    setIsLoading(true);
    setError('');
    setRecommendation('');

    try {
      const result = await getCarRecommendation(prompt, CARS_DATA);
      setRecommendation(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Your Smart Car Assistant</h2>
          <p className="text-gray-400 mt-2">Not sure where to start? Describe what you're looking for and let our AI help.</p>
          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4"></div>
        </div>

        <div className="max-w-3xl mx-auto bg-gray-900 p-8 rounded-xl shadow-2xl shadow-cyan-500/10">
          <div className="flex flex-col gap-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the car you're looking for... e.g., 'a safe and fuel-efficient family car'"
              className="w-full h-28 p-4 bg-gray-700 text-white rounded-lg border-2 border-gray-600 focus:border-cyan-500 focus:ring-cyan-500 transition duration-300 placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={handleGetRecommendation}
              disabled={isLoading}
              className="bg-cyan-500 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-cyan-400 transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </>
              ) : 'Get Recommendation'}
            </button>
          </div>
          {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
          
          {recommendation && (
            <div className="mt-8 p-6 bg-gray-800 border-l-4 border-cyan-400 rounded-lg">
              <h4 className="text-xl font-semibold text-white mb-2">Our Recommendation for You:</h4>
              <p className="text-gray-300 whitespace-pre-wrap">{recommendation}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;