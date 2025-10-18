#!/usr/bin/env python3
"""
Simplified model training script for SustainAI
This creates mock models for demonstration purposes
"""

import os
import json
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
import joblib

def create_mock_data():
    """Create mock air quality data for training"""
    np.random.seed(42)
    n_samples = 10000
    
    # Generate realistic air quality data
    data = {
        'PM2.5': np.random.lognormal(2.5, 1.0, n_samples),
        'NO2': np.random.lognormal(2.0, 0.8, n_samples),
        'CO': np.random.lognormal(1.5, 0.7, n_samples),
        'O3': np.random.lognormal(2.2, 0.6, n_samples),
        'SO2': np.random.lognormal(1.8, 0.9, n_samples),
        'temperature_celsius': np.random.normal(20, 10, n_samples),
        'humidity': np.random.uniform(30, 90, n_samples),
        'wind_kph': np.random.exponential(10, n_samples),
        'pressure_mb': np.random.normal(1013, 50, n_samples),
        'visibility_km': np.random.uniform(5, 15, n_samples),
        'hour': np.random.randint(0, 24, n_samples),
        'month': np.random.randint(1, 13, n_samples),
        'latitude': np.random.uniform(-60, 60, n_samples),
        'longitude': np.random.uniform(-180, 180, n_samples)
    }
    
    df = pd.DataFrame(data)
    
    # Add some correlations
    df['PM2.5'] = df['PM2.5'] + 0.3 * df['NO2'] + 0.1 * df['CO']
    df['PM2.5'] = np.maximum(df['PM2.5'], 5)  # Minimum realistic value
    
    return df

def train_models():
    """Train nowcast and forecast models"""
    print("Creating mock training data...")
    df = create_mock_data()
    
    # Feature columns (exclude target)
    feature_cols = [col for col in df.columns if col != 'PM2.5']
    
    # Nowcast model (predict current PM2.5 from current conditions)
    print("Training nowcast model...")
    X_nowcast = df[feature_cols].copy()
    y_nowcast = df['PM2.5'].copy()
    
    # Impute missing values
    imputer_nowcast = SimpleImputer(strategy='median')
    X_nowcast = pd.DataFrame(
        imputer_nowcast.fit_transform(X_nowcast),
        columns=X_nowcast.columns
    )
    
    # Train model
    model_nowcast = RandomForestRegressor(
        n_estimators=100,
        random_state=42,
        n_jobs=-1
    )
    model_nowcast.fit(X_nowcast, y_nowcast)
    
    # Forecast model (predict future PM2.5 from current conditions)
    print("Training forecast model...")
    X_forecast = df[feature_cols].copy()
    # For forecast, we'll predict PM2.5 based on current conditions
    y_forecast = df['PM2.5'].copy()
    
    # Add some noise to make forecasting more challenging
    y_forecast = y_forecast + np.random.normal(0, y_forecast.std() * 0.1, len(y_forecast))
    
    # Impute missing values
    imputer_forecast = SimpleImputer(strategy='median')
    X_forecast = pd.DataFrame(
        imputer_forecast.fit_transform(X_forecast),
        columns=X_forecast.columns
    )
    
    # Train model
    model_forecast = RandomForestRegressor(
        n_estimators=100,
        random_state=42,
        n_jobs=-1
    )
    model_forecast.fit(X_forecast, y_forecast)
    
    return {
        'nowcast_model': model_nowcast,
        'forecast_model': model_forecast,
        'nowcast_imputer': imputer_nowcast,
        'forecast_imputer': imputer_forecast,
        'features': feature_cols
    }

def save_models(models):
    """Save trained models and metadata"""
    os.makedirs('models', exist_ok=True)
    
    # Save models
    joblib.dump(models['nowcast_model'], 'models/nowcast_xgb.pkl')
    joblib.dump(models['forecast_model'], 'models/forecast_xgb.pkl')
    
    # Save preprocessors
    joblib.dump(models['nowcast_imputer'], 'models/nowcast_imputer.pkl')
    joblib.dump(models['forecast_imputer'], 'models/forecast_imputer.pkl')
    
    # Save feature lists
    features_data = {
        'nowcast_features': models['features'],
        'forecast_features': models['features']
    }
    
    with open('models/features.json', 'w') as f:
        json.dump(features_data, f, indent=2)
    
    # Create a simple model info file
    model_info = {
        'created_at': pd.Timestamp.now().isoformat(),
        'model_type': 'RandomForestRegressor',
        'features': models['features'],
        'description': 'Mock models for SustainAI demonstration'
    }
    
    with open('models/model_info.json', 'w') as f:
        json.dump(model_info, f, indent=2)
    
    print("Models saved successfully!")
    print(f"Features: {models['features']}")

if __name__ == '__main__':
    print("Training SustainAI models...")
    models = train_models()
    save_models(models)
    print("Training completed!")

