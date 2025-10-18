import React, { useState } from 'react';

const Explainability = () => {
  const [selectedCity, setSelectedCity] = useState('delhi');

  const shapData = {
    delhi: {
      chart: (
        <div className="space-y-4">
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">PM2.5</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">NO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">CO</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">O₃</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">SO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '15%' }}></div>
            </div>
          </div>
        </div>
      ),
      explanation: (
        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Why is there pollution in Delhi?</h4>
          <p className="text-gray-700">
            High PM2.5 and NO₂ levels due to traffic congestion, industrial activities, 
            and crop residue burning in nearby regions.
          </p>
        </div>
      )
    },
    la: {
      chart: (
        <div className="space-y-4">
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">O₃</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">NO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">PM2.5</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '50%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">CO</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">SO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '10%' }}></div>
            </div>
          </div>
        </div>
      ),
      explanation: (
        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Why is there pollution in Los Angeles?</h4>
          <p className="text-gray-700">
            High O₃ (Ozone) and NO₂ levels are primarily due to vehicle emissions reacting with sunlight 
            (photochemical smog), a common issue in sunny, high-traffic urban areas.
          </p>
        </div>
      )
    },
    beijing: {
      chart: (
        <div className="space-y-4">
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">PM2.5</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '95%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">SO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">NO₂</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">CO</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
          <div className="flex items-center">
            <span className="w-16 text-right mr-4 font-medium text-gray-600">O₃</span>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div className="bg-teal-500 h-6 rounded-full" style={{ width: '25%' }}></div>
            </div>
          </div>
        </div>
      ),
      explanation: (
        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Why is there pollution in Beijing?</h4>
          <p className="text-gray-700">
            Significant PM2.5 and SO₂ levels are often linked to industrial emissions from surrounding 
            regions and coal combustion for heating during colder months.
          </p>
        </div>
      )
    }
  };

  const currentData = shapData[selectedCity];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Explainability: SHAP Analysis</h2>
      <p className="text-gray-600 mb-6">
        Select a city to view how SHAP values explain the contribution of pollutants to its AQI, 
        along with reasons for pollution in that location.
      </p>
      
      <div className="mb-6">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="delhi">Delhi</option>
          <option value="la">Los Angeles</option>
          <option value="beijing">Beijing</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          {currentData.chart}
          <p className="text-sm text-gray-500 mt-4 text-center">
            Higher impact values indicate stronger contribution of that pollutant to AQI prediction in {selectedCity === 'delhi' ? 'Delhi' : selectedCity === 'la' ? 'Los Angeles' : 'Beijing'}.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
          {currentData.explanation}
        </div>
      </div>
    </div>
  );
};

export default Explainability;


