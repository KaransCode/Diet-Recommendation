# 🥗 VitalEat: AI Nutritionist

VitalEat is a Full-Stack MERN + Python Microservices application that acts as a personalized High-Level AI Health Assistant. It uses Machine Learning to analyze clinical profiles and generate dynamic 4-meal diet plans with macro-nutrient distribution.

## 🚀 Architecture
This project is divided into three main microservices:
1. **Frontend (React + Vite + Tailwind CSS):** A futuristic, Glassmorphism & Dark Mode UI.
2. **Backend (Node.js + Express + MongoDB):** The API Gateway that connects the UI to the AI.
3. **ML Service (Python + FastAPI):** The Machine Learning engine hosting the Random Forest models.

---

## 🛠️ Prerequisites
Before running the project, make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (for Frontend and Backend)
- [Python 3.8+](https://www.python.org/) (for ML Service)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or via Atlas)

---

## 💻 How to Run the Project (Locally)

Because this is a microservices architecture, you need to start the 3 services in **three separate terminal windows**.

### 1. Start the Python ML Service (Terminal 1)
Open a terminal in the `ml_service` folder and run:
```bash
cd ml_service
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
> **Note:** Ensure your model files (`diet_model.pkl`, `encoders.pkl`, `target_encoder.pkl`) are placed inside the `ml_service/models/` folder.

### 2. Start the Node.js Backend (Terminal 2)
Open a new terminal in the `backend` folder and run:
```bash
cd backend
npm install
npm run dev
```
*(Make sure MongoDB is running on your machine before starting the backend!)*

### 3. Start the React Frontend (Terminal 3)
Open a new terminal in the `frontend` folder and run:
```bash
cd frontend
npm install
npm run dev
```

Once the frontend starts, open your browser and navigate to `http://localhost:5173`.

---

## 📁 Project Structure

```text
Diet-recommendation/
│
├── frontend/                 # React.js UI (Vite + Tailwind)
├── backend/                  # Node.js + Express API
└── ml_service/               # Python FastAPI Machine Learning models
    ├── models/               # .pkl ML files
    └── main.py               # AI prediction endpoint
```
