import React from 'react';
import { Leaf, Brain, CheckCircle, Users } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-12">
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          SustainAI: Explainable Intelligence for a Cleaner Tomorrow
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Harnessing explainable AI to empower environmental action. Our platform provides clear, 
          data-driven insights for air quality and promotes a more sustainable future by tracking 
          the carbon footprint of our models.
        </p>
      </div>

      <div className="text-center mb-12">
        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-gray-200 text-green-600 border-green-600/20">
          Project Components
        </span>
        <h3 className="text-3xl font-bold mb-8 text-gray-900">Core Project Features</h3>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="group hover:shadow-xl transition-all duration-300 bg-white border border-gray-200 hover:border-green-400 relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-gradient-to-br from-green-400 to-teal-500 rounded-full -translate-y-16 translate-x-16 transition-transform group-hover:scale-110"></div>
          <div className="p-6 relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img 
                  src="/images/eco-icon.svg" 
                  alt="Air Quality Analysis" 
                  className="w-12 h-12 rounded-lg shadow-md" 
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 text-white rounded-full p-1">
                  <Leaf className="w-4 h-4" />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Air Quality Analysis</h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                Kaggle Data
              </span>
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                AQI Prediction
              </span>
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                5 Pollutants
              </span>
            </div>
            <p className="text-base mb-4 leading-relaxed text-gray-700">
              Predict air quality with precision. Our models analyze data from over 23,463 cities 
              worldwide, providing a comprehensive view of AQI trends and patterns.
            </p>
            <p className="text-sm text-gray-500">
              Deep dive into pollutant concentrations (CO, O3, NO2, PM2.5) with advanced predictive modeling.
            </p>
          </div>
        </div>

        <div className="group hover:shadow-xl transition-all duration-300 bg-white border border-gray-200 hover:border-green-400 relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-gradient-to-br from-green-400 to-teal-500 rounded-full -translate-y-16 translate-x-16 transition-transform group-hover:scale-110"></div>
          <div className="p-6 relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img 
                  src="/images/ai-icon.svg" 
                  alt="Explainable AI" 
                  className="w-12 h-12 rounded-lg shadow-md" 
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 text-white rounded-full p-1">
                  <Brain className="w-4 h-4" />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Explainable AI Implementation</h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                SHAP Integration
              </span>
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                Model Transparency
              </span>
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-green-400 text-green-500">
                Feature Importance
              </span>
            </div>
            <p className="text-base mb-4 leading-relaxed text-gray-700">
              Go beyond the prediction. Our SHAP-powered engine provides transparent, easy-to-understand 
              model insights, revealing the key factors behind every result.
            </p>
            <p className="text-sm text-gray-500">
              Empower environmental decision-makers with clear, interpretable AI.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between group hover:shadow-xl transition-all duration-300 bg-white border border-gray-200 hover:border-green-400 relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-gradient-to-br from-green-400 to-teal-500 rounded-full -translate-y-16 translate-x-16 transition-transform group-hover:scale-110"></div>
          <div className="p-6 relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img 
                  src="/images/accuracy-icon.svg" 
                  alt="Model Accuracy" 
                  className="w-12 h-12 rounded-lg shadow-md" 
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 text-white rounded-full p-1">
                  <CheckCircle className="w-4 h-4" />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Model Accuracy</h3>
              </div>
            </div>
            <p className="text-base text-gray-700">Performance metrics for the trained model.</p>
          </div>
          <div className="p-6 pt-0 relative flex-grow">
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <span className="h-6 w-6 text-green-500">
                    <Leaf className="w-6 h-6" />
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold">Air Quality Models</h4>
                  <p className="text-gray-600 text-sm">87% accuracy with confidence intervals</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-20">
        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-gray-200 text-green-600 border-green-600/20">
          Our Team
        </span>
        <h3 className="text-3xl font-bold mb-8 text-gray-900">Meet the Creators</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {['Harthik MV', 'Tejas', 'Sridhar M', 'Vinayak Sharma', 'Bhanu Sharma'].map((name) => (
            <div key={name} className="p-4 bg-white border border-gray-200 hover:border-green-400 transition-all duration-300 hover:shadow-md rounded-xl text-center">
              <Users className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
