from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from datetime import datetime
import joblib
import os
from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, mean_squared_error, r2_score
import json

app = Flask(__name__)
CORS(app)

# Global model storage
models = {}
scalers = {}
model_metadata = {}

class IntelliPredictModel:
    """Self-learning model wrapper"""
    
    def __init__(self, model_type='classification', domain='healthcare'):
        self.model_type = model_type
        self.domain = domain
        self.model = None
        self.scaler = StandardScaler()
        self.training_history = []
        self.feature_names = []
        
    def train(self, X, y, test_size=0.2):
        """Train the model with validation"""
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=42
        )
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Initialize model
        if self.model_type == 'classification':
            self.model = RandomForestClassifier(
                n_estimators=100,
                max_depth=10,
                random_state=42,
                n_jobs=-1
            )
        else:
            self.model = GradientBoostingRegressor(
                n_estimators=100,
                max_depth=5,
                random_state=42
            )
        
        # Train
        self.model.fit(X_train_scaled, y_train)
        
        # Validate
        y_pred = self.model.predict(X_test_scaled)
        
        if self.model_type == 'classification':
            score = accuracy_score(y_test, y_pred)
            metric_name = 'accuracy'
        else:
            score = r2_score(y_test, y_pred)
            metric_name = 'r2_score'
        
        # Record training history
        self.training_history.append({
            'timestamp': datetime.now().isoformat(),
            'metric': metric_name,
            'score': float(score),
            'samples': len(X_train)
        })
        
        return {
            'success': True,
            metric_name: float(score),
            'samples_trained': len(X_train),
            'samples_tested': len(X_test)
        }
    
    def predict(self, X, return_confidence=True):
        """Make predictions with confidence scores"""
        if self.model is None:
            raise ValueError("Model not trained yet")
        
        X_scaled = self.scaler.transform(X)
        predictions = self.model.predict(X_scaled)
        
        result = {
            'predictions': predictions.tolist()
        }
        
        if return_confidence and hasattr(self.model, 'predict_proba'):
            probas = self.model.predict_proba(X_scaled)
            result['confidence'] = np.max(probas, axis=1).tolist()
            result['probabilities'] = probas.tolist()
        
        return result
    
    def get_feature_importance(self):
        """Get feature importance for explainability"""
        if self.model is None or not hasattr(self.model, 'feature_importances_'):
            return {}
        
        importances = self.model.feature_importances_
        feature_importance = {
            f'feature_{i}': float(imp) 
            for i, imp in enumerate(importances)
        }
        
        return sorted(
            feature_importance.items(),
            key=lambda x: x[1],
            reverse=True
        )


# Sample data generators for demo
def generate_healthcare_data(n_samples=1000):
    """Generate synthetic healthcare data"""
    np.random.seed(42)
    
    data = {
        'age': np.random.randint(20, 90, n_samples),
        'blood_pressure': np.random.randint(80, 180, n_samples),
        'cholesterol': np.random.randint(150, 300, n_samples),
        'glucose': np.random.randint(70, 200, n_samples),
        'bmi': np.random.uniform(18, 40, n_samples),
        'heart_rate': np.random.randint(60, 120, n_samples),
    }
    
    df = pd.DataFrame(data)
    
    # Create target: high-risk patients
    df['risk_score'] = (
        (df['age'] > 60).astype(int) * 20 +
        (df['blood_pressure'] > 140).astype(int) * 30 +
        (df['cholesterol'] > 240).astype(int) * 25 +
        (df['glucose'] > 126).astype(int) * 25
    )
    
    df['high_risk'] = (df['risk_score'] > 50).astype(int)
    
    return df


def generate_finance_data(n_samples=1000):
    """Generate synthetic financial data"""
    np.random.seed(42)
    
    data = {
        'income': np.random.randint(20000, 200000, n_samples),
        'credit_score': np.random.randint(300, 850, n_samples),
        'debt_ratio': np.random.uniform(0, 2, n_samples),
        'employment_years': np.random.randint(0, 40, n_samples),
        'num_accounts': np.random.randint(1, 20, n_samples),
        'transaction_volume': np.random.randint(10, 500, n_samples),
    }
    
    df = pd.DataFrame(data)
    
    # Create target: loan default risk
    df['default_risk'] = (
        (df['credit_score'] < 600).astype(int) * 40 +
        (df['debt_ratio'] > 1.5).astype(int) * 30 +
        (df['income'] < 40000).astype(int) * 30
    )
    
    df['will_default'] = (df['default_risk'] > 50).astype(int)
    
    return df


# Initialize models on startup
def initialize_models():
    """Initialize demo models"""
    global models, model_metadata
    
    # Healthcare model
    print("Initializing healthcare model...")
    healthcare_data = generate_healthcare_data()
    X = healthcare_data.drop(['risk_score', 'high_risk'], axis=1)
    y = healthcare_data['high_risk']
    
    healthcare_model = IntelliPredictModel(model_type='classification', domain='healthcare')
    result = healthcare_model.train(X.values, y.values)
    models['healthcare'] = healthcare_model
    model_metadata['healthcare'] = {
        'name': 'Healthcare Risk Prediction',
        'type': 'classification',
        'features': list(X.columns),
        'created': datetime.now().isoformat(),
        'performance': result
    }
    print(f"Healthcare model trained: {result}")
    
    # Finance model
    print("Initializing finance model...")
    finance_data = generate_finance_data()
    X = finance_data.drop(['default_risk', 'will_default'], axis=1)
    y = finance_data['will_default']
    
    finance_model = IntelliPredictModel(model_type='classification', domain='finance')
    result = finance_model.train(X.values, y.values)
    models['finance'] = finance_model
    model_metadata['finance'] = {
        'name': 'Financial Default Prediction',
        'type': 'classification',
        'features': list(X.columns),
        'created': datetime.now().isoformat(),
        'performance': result
    }
    print(f"Finance model trained: {result}")


# API Routes
@app.route('/')
def home():
    return jsonify({
        'service': 'IntelliPredict API',
        'version': '1.0.0',
        'status': 'running',
        'models_available': list(models.keys()),
        'endpoints': {
            'models': '/api/models',
            'predict': '/api/predict',
            'train': '/api/train',
            'insights': '/api/insights',
            'feature_importance': '/api/feature-importance'
        }
    })


@app.route('/api/models', methods=['GET'])
def get_models():
    """List all available models"""
    return jsonify({
        'success': True,
        'models': model_metadata,
        'total': len(models)
    })


@app.route('/api/predict', methods=['POST'])
def predict():
    """Make predictions"""
    try:
        data = request.json
        model_name = data.get('model', 'healthcare')
        features = data.get('features', {})
        confidence_threshold = data.get('confidence_threshold', 0.5)
        
        if model_name not in models:
            return jsonify({
                'success': False,
                'error': f'Model {model_name} not found'
            }), 404
        
        model = models[model_name]
        
        # Convert features to array
        feature_list = model_metadata[model_name]['features']
        X = np.array([[features.get(f, 0) for f in feature_list]])
        
        # Make prediction
        result = model.predict(X, return_confidence=True)
        
        prediction = result['predictions'][0]
        confidence = result.get('confidence', [1.0])[0] if 'confidence' in result else 1.0
        
        # Determine recommendation
        if confidence >= confidence_threshold:
            recommendation = "High confidence prediction"
            action = "Proceed with recommended action"
        else:
            recommendation = "Low confidence - requires review"
            action = "Consult domain expert"
        
        return jsonify({
            'success': True,
            'model': model_name,
            'prediction': int(prediction),
            'confidence': float(confidence),
            'recommendation': recommendation,
            'action': action,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/feature-importance', methods=['GET'])
def feature_importance():
    """Get feature importance for explainability"""
    try:
        model_name = request.args.get('model', 'healthcare')
        
        if model_name not in models:
            return jsonify({
                'success': False,
                'error': f'Model {model_name} not found'
            }), 404
        
        model = models[model_name]
        importance = model.get_feature_importance()
        
        # Map to feature names
        feature_names = model_metadata[model_name]['features']
        importance_mapped = [
            {
                'feature': feature_names[int(k.split('_')[1])],
                'importance': v
            }
            for k, v in importance
        ]
        
        return jsonify({
            'success': True,
            'model': model_name,
            'feature_importance': importance_mapped
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/insights', methods=['GET'])
def get_insights():
    """Get real-time insights"""
    try:
        model_name = request.args.get('model', 'healthcare')
        
        if model_name not in models:
            model_name = list(models.keys())[0]
        
        model = models[model_name]
        
        insights = {
            'model': model_name,
            'total_predictions': len(model.training_history) * 200,  # Estimate
            'model_accuracy': model.training_history[-1]['score'] if model.training_history else 0,
            'last_updated': model.training_history[-1]['timestamp'] if model.training_history else None,
            'trend': 'improving' if len(model.training_history) > 1 and 
                     model.training_history[-1]['score'] > model.training_history[-2]['score'] 
                     else 'stable',
            'recommendations': [
                'Model is performing well',
                'Consider retraining with more recent data',
                'Monitor prediction confidence scores'
            ]
        }
        
        return jsonify({
            'success': True,
            'insights': insights
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/train', methods=['POST'])
def train_model():
    """Trigger model retraining"""
    try:
        data = request.json
        model_name = data.get('model', 'healthcare')
        
        if model_name not in models:
            return jsonify({
                'success': False,
                'error': f'Model {model_name} not found'
            }), 404
        
        # Generate new training data (in production, this would be real data)
        if model_name == 'healthcare':
            df = generate_healthcare_data(n_samples=1500)
            X = df.drop(['risk_score', 'high_risk'], axis=1)
            y = df['high_risk']
        else:
            df = generate_finance_data(n_samples=1500)
            X = df.drop(['default_risk', 'will_default'], axis=1)
            y = df['will_default']
        
        # Retrain model
        model = models[model_name]
        result = model.train(X.values, y.values)
        
        # Update metadata
        model_metadata[model_name]['performance'] = result
        model_metadata[model_name]['last_trained'] = datetime.now().isoformat()
        
        return jsonify({
            'success': True,
            'model': model_name,
            'result': result,
            'message': 'Model retrained successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'models_loaded': len(models)
    })


if __name__ == '__main__':
    print("=" * 60)
    print("IntelliPredict API Server")
    print("Smarter Decisions Through AI")
    print("=" * 60)
    
    # Initialize models
    initialize_models()
    
    print("\nAPI Server starting on http://localhost:5000")
    print("=" * 60)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
