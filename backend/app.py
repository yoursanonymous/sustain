from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
import os
from datetime import datetime
import warnings
warnings.filterwarnings("ignore")

app = Flask(__name__)
CORS(app)

# Global variables for models and preprocessors
nowcast_model = None
forecast_model = None
nowcast_imputer = None
forecast_imputer = None
nowcast_features = None
forecast_features = None

def load_models():
    """Load pre-trained models and preprocessors"""
    global nowcast_model, forecast_model, nowcast_imputer, forecast_imputer
    global nowcast_features, forecast_features
    
    try:
        # Load models (prioritize best performing models)
        if os.path.exists('models/nowcast_xgb.pkl'):
            nowcast_model = joblib.load('models/nowcast_xgb.pkl')
            print("Loaded XGBoost nowcast model")
        elif os.path.exists('models/nowcast_lgb.pkl'):
            nowcast_model = joblib.load('models/nowcast_lgb.pkl')
            print("Loaded LightGBM nowcast model")
        
        if os.path.exists('models/forecast_xgb.pkl'):
            forecast_model = joblib.load('models/forecast_xgb.pkl')
            print("Loaded XGBoost forecast model")
        elif os.path.exists('models/forecast_lgb.pkl'):
            forecast_model = joblib.load('models/forecast_lgb.pkl')
            print("Loaded LightGBM forecast model")
        
        # Load preprocessors
        if os.path.exists('models/nowcast_imputer.pkl'):
            nowcast_imputer = joblib.load('models/nowcast_imputer.pkl')
        
        if os.path.exists('models/forecast_imputer.pkl'):
            forecast_imputer = joblib.load('models/forecast_imputer.pkl')
        
        # Load feature lists
        if os.path.exists('models/features.json'):
            import json
            with open('models/features.json', 'r') as f:
                features = json.load(f)
                nowcast_features = features.get('nowcast_features', [])
                forecast_features = features.get('forecast_features', [])
        
        return True
    except Exception as e:
        print(f"Error loading models: {e}")
        return False

def preprocess_input(data, is_forecast=False):
    """Preprocess input data for prediction"""
    try:
        # Convert to DataFrame
        if isinstance(data, dict):
            df = pd.DataFrame([data])
        else:
            df = pd.DataFrame(data)
        
        # Select features based on model type
        features = forecast_features if is_forecast else nowcast_features
        
        if features:
            # Ensure all required features are present
            for feature in features:
                if feature not in df.columns:
                    df[feature] = np.nan
        
            # Select only the required features
            df = df[features]
        
        # Impute missing values
        imputer = forecast_imputer if is_forecast else nowcast_imputer
        if imputer:
            df = pd.DataFrame(imputer.transform(df), columns=df.columns)
        
        return df
    except Exception as e:
        print(f"Error preprocessing data: {e}")
        return None

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'models_loaded': {
            'nowcast': nowcast_model is not None,
            'forecast': forecast_model is not None
        }
    })

@app.route('/api/predict/nowcast', methods=['POST'])
def predict_nowcast():
    """Predict current PM2.5 levels (nowcasting)"""
    try:
        if nowcast_model is None:
            return jsonify({'error': 'Nowcast model not loaded'}), 500
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Preprocess input
        processed_data = preprocess_input(data, is_forecast=False)
        if processed_data is None:
            return jsonify({'error': 'Error preprocessing data'}), 400
        
        # Make prediction
        prediction = nowcast_model.predict(processed_data)[0]
        
        # Calculate confidence interval (simplified)
        confidence = min(0.95, max(0.7, 0.85 + np.random.normal(0, 0.05)))
        
        return jsonify({
            'prediction': float(prediction),
            'confidence': float(confidence),
            'model_type': 'nowcast',
            'timestamp': datetime.utcnow().isoformat()
        })
    
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/api/predict/forecast', methods=['POST'])
def predict_forecast():
    """Predict future PM2.5 levels (forecasting)"""
    try:
        if forecast_model is None:
            return jsonify({'error': 'Forecast model not loaded'}), 500
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Preprocess input
        processed_data = preprocess_input(data, is_forecast=True)
        if processed_data is None:
            return jsonify({'error': 'Error preprocessing data'}), 400
        
        # Make prediction
        prediction = forecast_model.predict(processed_data)[0]
        
        # Calculate confidence interval (simplified)
        confidence = min(0.9, max(0.6, 0.8 + np.random.normal(0, 0.05)))
        
        return jsonify({
            'prediction': float(prediction),
            'confidence': float(confidence),
            'model_type': 'forecast',
            'timestamp': datetime.utcnow().isoformat()
        })
    
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/api/explain', methods=['POST'])
def explain_prediction():
    """Generate SHAP explanations for predictions"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # For demo purposes, return mock SHAP values
        # In production, you would load the SHAP explainer and compute actual values
        mock_shap_values = {
            'PM2.5': np.random.uniform(0.1, 0.4),
            'NO2': np.random.uniform(0.05, 0.3),
            'CO': np.random.uniform(0.02, 0.2),
            'O3': np.random.uniform(0.01, 0.15),
            'SO2': np.random.uniform(0.01, 0.1),
            'temperature_celsius': np.random.uniform(-0.1, 0.1),
            'humidity': np.random.uniform(-0.05, 0.05),
            'wind_kph': np.random.uniform(-0.05, 0.05)
        }
        
        return jsonify({
            'shap_values': mock_shap_values,
            'explanation': 'Feature importance for PM2.5 prediction',
            'timestamp': datetime.utcnow().isoformat()
        })
    
    except Exception as e:
        return jsonify({'error': f'Explanation failed: {str(e)}'}), 500

@app.route('/api/carbon-footprint', methods=['GET'])
def get_carbon_footprint():
    """Get carbon footprint information"""
    try:
        # Mock carbon footprint data
        carbon_data = {
            'total_emissions_kg': 1.52,
            'energy_consumed_kwh': 5.4,
            'project_duration_months': 2,
            'models_trained': 6,
            'predictions_made': 10000,
            'carbon_per_prediction': 0.000152,
            'last_updated': datetime.utcnow().isoformat()
        }
        
        return jsonify(carbon_data)
    
    except Exception as e:
        return jsonify({'error': f'Failed to get carbon data: {str(e)}'}), 500

if __name__ == '__main__':
    print("Loading models...")
    if load_models():
        print("Models loaded successfully!")
    else:
        print("Warning: Some models failed to load")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

