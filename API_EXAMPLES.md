# 🔌 IntelliPredict API Examples

Complete guide to using the IntelliPredict API with real examples.

---

## 🌐 Base URL

```
http://localhost:5000
```

---

## 📋 Available Endpoints

### 1. Get API Information

**Endpoint:** `GET /`

**Description:** Get API status and available endpoints

**Example Request:**
```bash
curl http://localhost:5000/
```

**Example Response:**
```json
{
  "service": "IntelliPredict API",
  "version": "1.0.0",
  "status": "running",
  "models_available": ["healthcare", "finance"],
  "endpoints": {
    "models": "/api/models",
    "predict": "/api/predict",
    "train": "/api/train",
    "insights": "/api/insights",
    "feature_importance": "/api/feature-importance"
  }
}
```

---

### 2. List All Models

**Endpoint:** `GET /api/models`

**Description:** Get list of all available ML models with metadata

**Example Request:**
```bash
curl http://localhost:5000/api/models
```

**Example Response:**
```json
{
  "success": true,
  "total": 2,
  "models": {
    "healthcare": {
      "name": "Healthcare Risk Prediction",
      "type": "classification",
      "features": [
        "age",
        "blood_pressure",
        "cholesterol",
        "glucose",
        "bmi",
        "heart_rate"
      ],
      "created": "2025-10-15T10:30:00",
      "performance": {
        "success": true,
        "accuracy": 0.915,
        "samples_trained": 800,
        "samples_tested": 200
      }
    },
    "finance": {
      "name": "Financial Default Prediction",
      "type": "classification",
      "features": [
        "income",
        "credit_score",
        "debt_ratio",
        "employment_years",
        "num_accounts",
        "transaction_volume"
      ],
      "created": "2025-10-15T10:30:05",
      "performance": {
        "success": true,
        "accuracy": 0.928,
        "samples_trained": 800,
        "samples_tested": 200
      }
    }
  }
}
```

---

### 3. Make Prediction

**Endpoint:** `POST /api/predict`

**Description:** Make AI-powered predictions using trained models

#### Healthcare Prediction Example

**Request:**
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "model": "healthcare",
    "features": {
      "age": 65,
      "blood_pressure": 150,
      "cholesterol": 250,
      "glucose": 140,
      "bmi": 28.5,
      "heart_rate": 85
    },
    "confidence_threshold": 0.7
  }'
```

**Response:**
```json
{
  "success": true,
  "model": "healthcare",
  "prediction": 1,
  "confidence": 0.89,
  "recommendation": "High confidence prediction",
  "action": "Proceed with recommended action",
  "timestamp": "2025-10-15T11:45:23"
}
```

**Interpretation:**
- `prediction: 1` → High Risk Patient
- `confidence: 0.89` → 89% confidence in prediction
- Model recommends proceeding with recommended medical intervention

#### Finance Prediction Example

**Request:**
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "model": "finance",
    "features": {
      "income": 35000,
      "credit_score": 580,
      "debt_ratio": 1.8,
      "employment_years": 3,
      "num_accounts": 8,
      "transaction_volume": 150
    },
    "confidence_threshold": 0.7
  }'
```

**Response:**
```json
{
  "success": true,
  "model": "finance",
  "prediction": 1,
  "confidence": 0.92,
  "recommendation": "High confidence prediction",
  "action": "Proceed with recommended action",
  "timestamp": "2025-10-15T11:50:15"
}
```

**Interpretation:**
- `prediction: 1` → High Default Risk
- `confidence: 0.92` → 92% confidence
- Model suggests careful review before loan approval

---

### 4. Get Feature Importance

**Endpoint:** `GET /api/feature-importance?model={model_name}`

**Description:** Get feature importance for explainable AI

**Example Request:**
```bash
curl "http://localhost:5000/api/feature-importance?model=healthcare"
```

**Example Response:**
```json
{
  "success": true,
  "model": "healthcare",
  "feature_importance": [
    {
      "feature": "age",
      "importance": 0.285
    },
    {
      "feature": "cholesterol",
      "importance": 0.248
    },
    {
      "feature": "blood_pressure",
      "importance": 0.195
    },
    {
      "feature": "glucose",
      "importance": 0.142
    },
    {
      "feature": "bmi",
      "importance": 0.089
    },
    {
      "feature": "heart_rate",
      "importance": 0.041
    }
  ]
}
```

**Interpretation:**
- Age is the most important feature (28.5%)
- Cholesterol is second (24.8%)
- Heart rate has minimal impact (4.1%)

---

### 5. Get AI Insights

**Endpoint:** `GET /api/insights?model={model_name}`

**Description:** Get real-time AI-generated insights

**Example Request:**
```bash
curl "http://localhost:5000/api/insights?model=healthcare"
```

**Example Response:**
```json
{
  "success": true,
  "insights": {
    "model": "healthcare",
    "total_predictions": 40000,
    "model_accuracy": 0.915,
    "last_updated": "2025-10-15T10:30:00",
    "trend": "improving",
    "recommendations": [
      "Model is performing well",
      "Consider retraining with more recent data",
      "Monitor prediction confidence scores"
    ]
  }
}
```

---

### 6. Retrain Model

**Endpoint:** `POST /api/train`

**Description:** Trigger model retraining with new data

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "model": "healthcare"
  }'
```

**Example Response:**
```json
{
  "success": true,
  "model": "healthcare",
  "result": {
    "success": true,
    "accuracy": 0.923,
    "samples_trained": 1200,
    "samples_tested": 300
  },
  "message": "Model retrained successfully"
}
```

---

### 7. Health Check

**Endpoint:** `GET /api/health`

**Description:** Check API health status

**Example Request:**
```bash
curl http://localhost:5000/api/health
```

**Example Response:**
```json
{
  "status": "healthy",
  "timestamp": "2025-10-15T12:00:00",
  "models_loaded": 2
}
```

---

## 🧪 Test Data Examples

### Healthcare Test Cases

#### High Risk Patient
```json
{
  "age": 72,
  "blood_pressure": 165,
  "cholesterol": 280,
  "glucose": 155,
  "bmi": 32.5,
  "heart_rate": 95
}
```
**Expected:** High risk prediction

#### Low Risk Patient
```json
{
  "age": 35,
  "blood_pressure": 110,
  "cholesterol": 180,
  "glucose": 90,
  "bmi": 23.5,
  "heart_rate": 70
}
```
**Expected:** Low risk prediction

#### Borderline Case
```json
{
  "age": 55,
  "blood_pressure": 135,
  "cholesterol": 220,
  "glucose": 115,
  "bmi": 27.0,
  "heart_rate": 80
}
```
**Expected:** Medium confidence prediction

### Finance Test Cases

#### High Default Risk
```json
{
  "income": 28000,
  "credit_score": 540,
  "debt_ratio": 2.1,
  "employment_years": 1,
  "num_accounts": 12,
  "transaction_volume": 200
}
```
**Expected:** High default risk

#### Low Default Risk
```json
{
  "income": 85000,
  "credit_score": 780,
  "debt_ratio": 0.4,
  "employment_years": 10,
  "num_accounts": 5,
  "transaction_volume": 100
}
```
**Expected:** Low default risk

---

## 🔧 JavaScript/Axios Examples

### Making Predictions with Axios

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000';

// Healthcare Prediction
async function predictHealthRisk(patientData) {
  try {
    const response = await axios.post(`${API_URL}/api/predict`, {
      model: 'healthcare',
      features: patientData,
      confidence_threshold: 0.7
    });
    
    console.log('Prediction:', response.data.prediction);
    console.log('Confidence:', response.data.confidence);
    return response.data;
  } catch (error) {
    console.error('Prediction failed:', error);
  }
}

// Example usage
const patient = {
  age: 65,
  blood_pressure: 150,
  cholesterol: 250,
  glucose: 140,
  bmi: 28.5,
  heart_rate: 85
};

predictHealthRisk(patient);
```

### Getting Feature Importance

```javascript
async function getFeatureImportance(modelName) {
  try {
    const response = await axios.get(
      `${API_URL}/api/feature-importance?model=${modelName}`
    );
    
    response.data.feature_importance.forEach(item => {
      console.log(`${item.feature}: ${(item.importance * 100).toFixed(1)}%`);
    });
    
    return response.data;
  } catch (error) {
    console.error('Failed to get feature importance:', error);
  }
}

getFeatureImportance('healthcare');
```

---

## 🐍 Python Examples

### Using requests library

```python
import requests
import json

API_URL = 'http://localhost:5000'

# Make prediction
def predict(model, features):
    response = requests.post(
        f'{API_URL}/api/predict',
        json={
            'model': model,
            'features': features,
            'confidence_threshold': 0.7
        }
    )
    return response.json()

# Example usage
patient_data = {
    'age': 65,
    'blood_pressure': 150,
    'cholesterol': 250,
    'glucose': 140,
    'bmi': 28.5,
    'heart_rate': 85
}

result = predict('healthcare', patient_data)
print(f"Prediction: {result['prediction']}")
print(f"Confidence: {result['confidence']:.2%}")
```

---

## 🔍 Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": "Error message here"
}
```

### Common Errors

#### Model Not Found (404)
```json
{
  "success": false,
  "error": "Model healthcare not found"
}
```

#### Invalid Input (500)
```json
{
  "success": false,
  "error": "Missing required features"
}
```

### Best Practices

```javascript
async function safePrediction(model, features) {
  try {
    const response = await axios.post('/api/predict', {
      model,
      features,
      confidence_threshold: 0.7
    });
    
    if (response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.error);
    }
  } catch (error) {
    if (error.response) {
      // Server responded with error
      console.error('Server error:', error.response.data.error);
    } else if (error.request) {
      // No response received
      console.error('No response from server');
    } else {
      // Request setup error
      console.error('Error:', error.message);
    }
    return null;
  }
}
```

---

## 📊 Rate Limiting (Future)

Currently no rate limiting. Future implementation will include:

- **Rate Limit:** 100 requests per minute
- **Burst:** 20 requests per second
- **Headers:** `X-RateLimit-Remaining`, `X-RateLimit-Reset`

---

## 🔐 Authentication (Future)

Future versions will support JWT authentication:

```javascript
const response = await axios.post('/api/predict', data, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## 📝 Postman Collection

Import these examples into Postman:

1. Create new collection "IntelliPredict API"
2. Add requests from examples above
3. Set base URL variable: `{{base_url}} = http://localhost:5000`
4. Test all endpoints

---

## 🎯 Integration Examples

### React Component

```jsx
import { useState } from 'react';
import axios from 'axios';

function PredictionForm() {
  const [prediction, setPrediction] = useState(null);
  
  const handleSubmit = async (formData) => {
    const response = await axios.post('/api/predict', {
      model: 'healthcare',
      features: formData
    });
    setPrediction(response.data);
  };
  
  return (
    <div>
      {/* Form inputs */}
      {prediction && (
        <div>
          <p>Prediction: {prediction.prediction}</p>
          <p>Confidence: {prediction.confidence}</p>
        </div>
      )}
    </div>
  );
}
```

---

**IntelliPredict API** — *Complete API Documentation* 🔌✨
