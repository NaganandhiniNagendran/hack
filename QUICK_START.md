# ⚡ IntelliPredict - Quick Start Guide

Get IntelliPredict running in **5 minutes**! 🚀

---

## 🎯 Prerequisites Check

Before starting, ensure you have:
- ✅ **Python 3.9+** → Run: `python --version`
- ✅ **Node.js 18+** → Run: `node --version`
- ✅ **npm** → Run: `npm --version`

---

## 🚀 Fast Setup (Windows)

### Step 1: Run Automated Setup

**Double-click** `setup-project.bat`

This will automatically:
- Create Python virtual environment
- Install all backend dependencies
- Install all frontend dependencies

**Wait for**: "Setup Complete!" message

### Step 2: Start Backend

**Double-click** `start-backend.bat`

**Wait for**: 
```
API Server starting on http://localhost:5000
```

✅ **Keep this window open!**

### Step 3: Start Frontend

Open a **new window**, then **double-click** `start-frontend.bat`

**Wait for**:
```
Local: http://localhost:5173/
```

### Step 4: Open in Browser

Navigate to: **http://localhost:5173**

🎉 **Done!** IntelliPredict is now running!

---

## 🎨 View the Banner

Want to see the futuristic hackathon banner?

**Double-click** `banner.html` (opens in browser)

---

## 📋 Manual Setup (All Platforms)

### Backend Setup
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

### Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

---

## 🧪 Test the Application

### Test Healthcare Model
1. Select **"Healthcare Risk Prediction"**
2. Enter values:
   - Age: `65`
   - Blood Pressure: `150`
   - Cholesterol: `250`
   - Glucose: `140`
3. Click **"Predict"**
4. View risk assessment with confidence score

### Test Finance Model
1. Select **"Financial Default Prediction"**
2. Enter values:
   - Income: `35000`
   - Credit Score: `580`
   - Debt Ratio: `1.8`
   - Employment Years: `3`
3. Click **"Predict"**
4. View default risk prediction

---

## 🛠️ Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.9+)
- Ensure virtual environment is activated
- Run: `pip install -r requirements.txt`

### Frontend won't start
- Check Node version: `node --version` (need 18+)
- Delete `node_modules` folder
- Run: `npm install` again

### Port already in use
- Backend: Change port in `backend/app.py` (line 444)
- Frontend: Vite will auto-select next available port

---

## 📁 Project Structure

```
hackthon/
├── 📄 banner.html              # Futuristic hackathon banner
├── 🚀 setup-project.bat        # Automated setup
├── ▶️  start-backend.bat        # Start Flask API
├── ▶️  start-frontend.bat       # Start React app
├── 📚 README.md                # Main documentation
├── 📋 SETUP.md                 # Detailed setup guide
├── 🎯 PROJECT_SUMMARY.md       # Complete summary
├── 🎤 PRESENTATION.md          # Presentation slides
│
├── 🔧 backend/                 # Flask API + ML
│   ├── app.py                 # Main API server
│   ├── requirements.txt       # Python packages
│   └── .env.example           # Environment template
│
└── 🎨 frontend/                # React Dashboard
    ├── src/
    │   ├── App.jsx            # Main component
    │   ├── components/        # UI components
    │   └── index.css          # Global styles
    ├── package.json           # Node packages
    └── vite.config.js         # Vite config
```

---

## 🎯 What You'll See

### 1. **Dashboard** 🏠
- Real-time model performance metrics
- Interactive charts and visualizations
- Model selection (Healthcare/Finance)

### 2. **Prediction Panel** 🔮
- Input form for features
- Instant AI predictions
- Confidence scoring
- Actionable recommendations

### 3. **Insights Panel** 💡
- AI-generated insights
- Model statistics
- Performance trends
- Smart recommendations

### 4. **Futuristic Design** ✨
- Dark blue/turquoise gradient theme
- Animated particles and circuits
- Glowing UI elements
- Smooth transitions

---

## 📚 More Information

- **Full Documentation**: [README.md](README.md)
- **Setup Details**: [SETUP.md](SETUP.md)
- **Project Overview**: [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)
- **Presentation**: [PRESENTATION.md](PRESENTATION.md)
- **Complete Summary**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 🆘 Need Help?

1. Check [SETUP.md](SETUP.md) troubleshooting section
2. Ensure all prerequisites are installed
3. Verify ports 5000 and 5173 are available
4. Check that backend is running before starting frontend

---

## 🎉 Success!

You now have a fully functional AI-driven predictive intelligence platform running locally!

**Next Steps**:
- Explore the dashboard
- Test predictions
- Check out the code
- Read the documentation
- Customize for your needs

---

**IntelliPredict** — *Smarter Decisions Through AI* 🧠✨
