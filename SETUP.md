# IntelliPredict Setup Guide

## 🚀 Quick Start

Follow these steps to get IntelliPredict up and running on your local machine.

### Prerequisites

Ensure you have the following installed:
- **Python 3.9+** ([Download](https://www.python.org/downloads/))
- **Node.js 18+** and npm ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/))

### Step 1: Clone or Navigate to Project

```bash
cd c:\Users\NagaNandhini\OneDrive\Desktop\hackthon
```

### Step 2: Backend Setup (Flask API + ML Models)

#### 2.1 Create Python Virtual Environment

```bash
cd backend
python -m venv venv
```

#### 2.2 Activate Virtual Environment

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

#### 2.3 Install Python Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Flask (Web framework)
- Flask-CORS (Cross-origin support)
- scikit-learn (Machine learning)
- pandas, numpy (Data processing)
- joblib (Model persistence)

#### 2.4 Start the Backend Server

```bash
python app.py
```

You should see:
```
============================================================
IntelliPredict API Server
Smarter Decisions Through AI
============================================================
Initializing healthcare model...
Healthcare model trained: {'success': True, 'accuracy': 0.XX, ...}
Initializing finance model...
Finance model trained: {'success': True, 'accuracy': 0.XX, ...}

API Server starting on http://localhost:5000
============================================================
```

**Keep this terminal running!** The API will be available at `http://localhost:5000`

### Step 3: Frontend Setup (React Dashboard)

Open a **new terminal window** (keep the backend running).

#### 3.1 Navigate to Frontend Directory

```bash
cd c:\Users\NagaNandhini\OneDrive\Desktop\hackthon\frontend
```

#### 3.2 Install Node Dependencies

```bash
npm install
```

This will install:
- React 18 (UI framework)
- Vite (Build tool)
- Tailwind CSS (Styling)
- Chart libraries (Visualizations)
- Framer Motion (Animations)
- Axios (API calls)

#### 3.3 Start the Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 4: Access the Application

Open your browser and navigate to:

🌐 **http://localhost:5173**

You should see the IntelliPredict dashboard with:
- Futuristic dark blue/turquoise theme
- Animated background with particles and circuits
- AI model selection (Healthcare, Finance)
- Real-time prediction interface
- Performance charts and insights

---

## 🧪 Testing the Application

### Test Healthcare Model

1. Select **Healthcare Risk Prediction** model
2. In the "Make Prediction" panel, enter sample values:
   - Age: 65
   - Blood Pressure: 150
   - Cholesterol: 250
   - Glucose: 140
3. Click **Predict**
4. View the prediction result with confidence score

### Test Finance Model

1. Select **Financial Default Prediction** model
2. Enter sample values:
   - Income: 35000
   - Credit Score: 580
   - Debt Ratio: 1.8
   - Employment Years: 3
3. Click **Predict**
4. View risk assessment

---

## 🛠️ Troubleshooting

### Backend Issues

**Problem:** `ModuleNotFoundError: No module named 'flask'`
**Solution:** Make sure virtual environment is activated and dependencies installed
```bash
pip install -r requirements.txt
```

**Problem:** Port 5000 already in use
**Solution:** Change port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Frontend Issues

**Problem:** `npm install` fails
**Solution:** Clear npm cache and retry
```bash
npm cache clean --force
npm install
```

**Problem:** API connection error
**Solution:** Ensure backend is running on `http://localhost:5000` and check CORS settings

**Problem:** Port 5173 already in use
**Solution:** Vite will automatically use the next available port

---

## 📁 Project Structure

```
hackthon/
│
├── backend/                 # Flask API + ML Models
│   ├── app.py              # Main API server
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
│
├── frontend/               # React Dashboard
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json        # Node dependencies
│   ├── vite.config.js      # Vite configuration
│   └── tailwind.config.js  # Tailwind CSS config
│
├── README.md               # Project documentation
├── PROJECT_OVERVIEW.md     # Detailed project overview
└── SETUP.md               # This file
```

---

## 🎨 Features Overview

### Backend Features
- ✅ Self-learning ML models (Random Forest, Gradient Boosting)
- ✅ Healthcare risk prediction
- ✅ Financial default prediction
- ✅ RESTful API with multiple endpoints
- ✅ Feature importance for explainability
- ✅ Model retraining capabilities
- ✅ Real-time insights

### Frontend Features
- ✅ Futuristic UI with dark blue/turquoise theme
- ✅ Animated background with particles and circuits
- ✅ Real-time prediction interface
- ✅ Interactive charts (performance trends, activity)
- ✅ Model switching (Healthcare, Finance)
- ✅ Confidence scoring visualization
- ✅ Responsive design

---

## 🔧 Development Commands

### Backend
```bash
# Activate virtual environment
.\venv\Scripts\Activate.ps1  # Windows PowerShell

# Run server
python app.py

# Install new package
pip install package-name
pip freeze > requirements.txt
```

### Frontend
```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📊 API Endpoints

### GET `/api/models`
List all available models and their metadata

### POST `/api/predict`
Make predictions with input features
```json
{
  "model": "healthcare",
  "features": {...},
  "confidence_threshold": 0.7
}
```

### GET `/api/insights`
Get real-time insights and recommendations

### GET `/api/feature-importance?model=healthcare`
Get feature importance for explainability

### POST `/api/train`
Trigger model retraining

### GET `/api/health`
Health check endpoint

---

## 🎯 Next Steps

1. **Add More Models**: Implement Education and Retail prediction models
2. **User Authentication**: Add login/signup functionality
3. **Database Integration**: Connect to PostgreSQL for data persistence
4. **Model Monitoring**: Implement drift detection and alerts
5. **Advanced Visualizations**: Add more interactive charts
6. **Export Reports**: Enable PDF/CSV export of predictions
7. **Mobile App**: Build React Native mobile application

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Support

If you encounter any issues or have questions:
- Check the troubleshooting section above
- Review the [README.md](README.md) and [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)
- Open an issue on GitHub

---

**IntelliPredict** — *Building the future of AI-driven decision making* 🚀
