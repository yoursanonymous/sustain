import React from 'react';

const CarbonFootprint = () => {
  const [carbonData, setCarbonData] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    fetchCarbonData();
  }, []);

  const fetchCarbonData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/carbon-footprint');
      if (response.ok) {
        const data = await response.json();
        setCarbonData(data);
      }
    } catch (error) {
      console.error('Error fetching carbon data:', error);
    }
    setIsLoading(false);
  };

  const defaultMetrics = [
    {
      title: 'Total Carbon Emissions',
      value: '1.52 kg',
      description: 'equivalent to 6.3 km driven by an average car',
      color: 'text-green-700'
    },
    {
      title: 'Energy Consumed',
      value: '5.4 kWh',
      description: 'equivalent to charging a smartphone 440 times',
      color: 'text-green-700'
    },
    {
      title: 'Project Duration',
      value: '2 Months',
      description: 'for all model training and development',
      color: 'text-green-700'
    }
  ];

  const mlMetrics = carbonData ? [
    {
      title: 'Models Trained',
      value: carbonData.models_trained.toString(),
      description: 'machine learning models in production',
      color: 'text-blue-700'
    },
    {
      title: 'Predictions Made',
      value: carbonData.predictions_made.toLocaleString(),
      description: 'total predictions served',
      color: 'text-purple-700'
    },
    {
      title: 'Carbon per Prediction',
      value: `${(carbonData.carbon_per_prediction * 1000).toFixed(3)} mg`,
      description: 'average carbon footprint per prediction',
      color: 'text-orange-700'
    }
  ] : [];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Carbon-Conscious Computing</h2>
        <p className="text-gray-600 mb-6">
          In line with our mission, we track the carbon footprint of our AI models using CodeCarbon. 
          This promotes sustainable machine learning practices and reduces our environmental impact.
        </p>
      </div>

      {/* Project Metrics Grid */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Project Carbon Footprint</h3>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {defaultMetrics.map((metric, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4 shadow-md text-center">
              <p className="text-xl font-semibold mb-2">{metric.title}</p>
              <p className={`text-4xl font-bold mt-2 ${metric.color}`}>{metric.value}</p>
              <p className="text-gray-500 text-sm mt-1">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ML Model Metrics Grid */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">ML Model Carbon Tracking</h3>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
            <p className="mt-2 text-gray-600">Loading carbon data...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {mlMetrics.map((metric, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 shadow-md text-center">
                <p className="text-xl font-semibold mb-2">{metric.title}</p>
                <p className={`text-4xl font-bold mt-2 ${metric.color}`}>{metric.value}</p>
                <p className="text-gray-500 text-sm mt-1">{metric.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarbonFootprint;

