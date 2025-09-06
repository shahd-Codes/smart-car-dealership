import { GoogleGenAI } from "@google/genai";
import { Car } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCarRecommendation(prompt: string, carList: Car[]): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API key not found. Please set the API_KEY environment variable.");
  }
  
  const model = "gemini-2.5-flash";

  const carListString = carList.map(car => 
    `- ${car.year} ${car.make} ${car.model}: Price $${car.price.toLocaleString()}, Mileage ${car.mileage.toLocaleString()} km.`
  ).join('\n');

  const fullPrompt = `
  You are an expert and friendly car salesman at the "Luxury Car Showroom". A customer is looking for a car and this is their request: "${prompt}".

  Based on their request, recommend only one car from the following available list. Provide a short, persuasive paragraph explaining why this car is the best choice for them. Mention the make, model, year, and price. Do not recommend any car that is not on this list.

  Available Cars:
  ${carListString}

  Provide your answer in English.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: fullPrompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, an error occurred while trying to get a recommendation. Please try again later.";
  }
}