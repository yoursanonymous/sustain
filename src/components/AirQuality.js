import React, { useState } from 'react';

const AirQuality = () => {
  const [cityInput, setCityInput] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [isPredicting, setIsPredicting] = useState(false);

  const getAqiCategory = (aqi) => {
    if (aqi <= 50) return { label: 'Good', color: 'bg-green-500', text: 'text-green-500' };
    if (aqi <= 100) return { label: 'Satisfactory', color: 'bg-lime-500', text: 'text-lime-500' };
    if (aqi <= 200) return { label: 'Moderate', color: 'bg-yellow-500', text: 'text-yellow-500' };
    if (aqi <= 300) return { label: 'Poor', color: 'bg-orange-500', text: 'text-orange-500' };
    if (aqi <= 400) return { label: 'Very Poor', color: 'bg-red-500', text: 'text-red-500' };
    return { label: 'Severe', color: 'bg-purple-500', text: 'text-purple-500' };
  };

  const handlePrediction = () => {
    if (!cityInput.trim()) return;

    setIsPredicting(true);
    setPrediction(null);

    setTimeout(() => {
      const aqi = Math.floor(Math.random() * 500) + 1;
      const category = getAqiCategory(aqi);
      setPrediction({ aqi, category, city: cityInput.trim() });
      setIsPredicting(false);
    }, 1500);
  };

  const citiesData = [
    {
      name: 'Delhi, India',
      aqi: 356,
      category: 'Hazardous',
      color: 'text-red-500',
      pm25: '250 µg/m³',
      ozone: '180 ppb',
      bars: [60, 80, 70, 90, 85, 95, 92]
    },
    {
      name: 'Los Angeles, USA',
      aqi: 95,
      category: 'Moderate',
      color: 'text-yellow-500',
      pm25: '35 µg/m³',
      ozone: '105 ppb',
      bars: [30, 45, 50, 40, 25, 55, 48]
    },
    {
      name: 'Beijing, China',
      aqi: 152,
      category: 'Unhealthy',
      color: 'text-orange-500',
      pm25: '88 µg/m³',
      ozone: '90 ppb',
      bars: [75, 80, 65, 70, 85, 60, 78]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Main Air Quality Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Air Quality Pattern Analysis</h2>
        <p className="text-gray-600 mb-6">
          Uncover air quality insights with our interactive tools. Explore AQI levels and pollutant 
          concentrations across global cities, and use our simulated prediction tool to see real-time data trends.
        </p>
        
        {/* AQI Prediction Tool */}
        <div className="max-w-xl mx-auto p-6 bg-gray-50 rounded-2xl shadow-inner mb-8">
          <h3 className="text-xl font-semibold mb-4 text-center">AQI Prediction Tool</h3>
          <p className="text-gray-600 text-center mb-4">
            Get an instant, simulated Air Quality Index prediction for any city.
          </p>
          <div className="flex flex-col gap-4">
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="Enter city name (e.g., Delhi)"
              className="p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handlePrediction}
              disabled={isPredicting}
              className="w-full p-3 rounded-lg font-semibold transition-colors duration-200 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white"
            >
              {isPredicting ? 'Predicting...' : 'Get Prediction'}
            </button>
          </div>
          
          {prediction && (
            <div className="mt-4 p-4 rounded-lg bg-gray-100 border border-gray-200 text-center">
              <p className="text-sm font-light text-gray-500 mb-1">
                Simulated AQI for {prediction.city}
              </p>
              <div className="flex flex-col items-center justify-center">
                <span className={`text-5xl font-extrabold mb-1 ${prediction.category.text}`}>
                  {prediction.aqi}
                </span>
                <span className={`text-xl font-bold px-3 py-1 rounded-full text-white ${prediction.category.color}`}>
                  {prediction.category.label}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* City Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {citiesData.map((city, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-4 shadow-md">
            <h3 className="text-xl font-semibold mb-2">{city.name}</h3>
            <div className="flex items-center mb-2">
              <span className={`text-4xl font-bold mr-2 ${city.color}`}>{city.aqi}</span>
              <span className={`text-lg font-semibold ${city.color}`}>{city.category}</span>
            </div>
            <p className="text-sm text-gray-500">PM2.5: {city.pm25}</p>
            <p className="text-sm text-gray-500">Ozone: {city.ozone}</p>
            <div className="aqi-chart-container mt-4">
              {city.bars.map((height, barIndex) => (
                <div
                  key={barIndex}
                  className="aqi-bar"
                  style={{
                    height: `${height}%`,
                    backgroundColor: city.color === 'text-red-500' ? '#f87171' : 
                                   city.color === 'text-yellow-500' ? '#fbbf24' : '#f97316'
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirQuality;


