from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import os

app = FastAPI(title="VitaFlow AI ML Service", description="Predicts personalized 4-meal diet plans")

# Paths for models (Assuming user moves them into the ml_service/models folder)
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'diet_model.pkl')
ENCODERS_PATH = os.path.join(os.path.dirname(__file__), 'models', 'encoders.pkl')
TARGET_ENC_PATH = os.path.join(os.path.dirname(__file__), 'models', 'target_encoder.pkl')

model = None
encoders = None
target_le = None

@app.on_event("startup")
def load_models():
    global model, encoders, target_le
    try:
        model = joblib.load(MODEL_PATH)
        encoders = joblib.load(ENCODERS_PATH)
        target_le = joblib.load(TARGET_ENC_PATH)
        print("Models loaded successfully.")
    except Exception as e:
        print(f"Warning: Models not found at {MODEL_PATH}. Please move .pkl files to the ml_service/models folder.")

# Pydantic schema for the incoming request
class HealthProfile(BaseModel):
    Age: int
    Gender: str
    BMI: float
    Disease_Type: str
    Severity: str
    Physical_Activity_Level: str
    Cholesterol_mg_dL: float
    Glucose_mg_dL: float

# Predefined Meal structures based on Diet types
MEAL_TEMPLATES = {
    'Low_Carb': {
        'Breakfast': {'items': 'Eggs, Avocado, Spinach', 'calories': 400, 'time': '08:00', 'image_keyword': 'eggs'},
        'Lunch': {'items': 'Grilled Chicken, Broccoli, Olive Oil', 'calories': 500, 'time': '13:00', 'image_keyword': 'chicken salad'},
        'Snacks': {'items': 'Almonds, Greek Yogurt', 'calories': 200, 'time': '16:30', 'image_keyword': 'yogurt nuts'},
        'Dinner': {'items': 'Baked Salmon, Asparagus', 'calories': 450, 'time': '19:30', 'image_keyword': 'salmon'}
    },
    'Low_Sodium': {
        'Breakfast': {'items': 'Oatmeal, Apples, Unsalted Nuts', 'calories': 350, 'time': '08:00', 'image_keyword': 'oatmeal bowl'},
        'Lunch': {'items': 'Lentil Soup, Mixed Salad, Lemon', 'calories': 450, 'time': '13:00', 'image_keyword': 'lentil soup'},
        'Snacks': {'items': 'Fresh Carrots, Hummus', 'calories': 150, 'time': '16:30', 'image_keyword': 'hummus carrots'},
        'Dinner': {'items': 'Grilled Fish, Quinoa, Steamed Veggies', 'calories': 500, 'time': '19:30', 'image_keyword': 'grilled fish'}
    },
    'Balanced': {
        'Breakfast': {'items': 'Whole Grain Toast, Peanut Butter, Banana', 'calories': 400, 'time': '08:00', 'image_keyword': 'toast banana'},
        'Lunch': {'items': 'Brown Rice, Dal, Mixed Vegetables', 'calories': 550, 'time': '13:00', 'image_keyword': 'indian thali'},
        'Snacks': {'items': 'Fruit Salad, Chia Seeds', 'calories': 150, 'time': '16:30', 'image_keyword': 'fruit salad'},
        'Dinner': {'items': 'Roti, Paneer Curry, Side Salad', 'calories': 500, 'time': '19:30', 'image_keyword': 'paneer curry'}
    },
    'Low_Sugar': {
        'Breakfast': {'items': 'Chia Pudding, Berries, Almond Milk', 'calories': 300, 'time': '08:00', 'image_keyword': 'chia pudding'},
        'Lunch': {'items': 'Turkey Wrap, Lettuce, Tomato, Whole Wheat', 'calories': 450, 'time': '13:00', 'image_keyword': 'healthy wrap'},
        'Snacks': {'items': 'Roasted Makhana, Green Tea', 'calories': 100, 'time': '16:30', 'image_keyword': 'green tea'},
        'Dinner': {'items': 'Tofu Stir-fry, Zucchini Noodles', 'calories': 400, 'time': '19:30', 'image_keyword': 'tofu stir fry'}
    }
}

@app.post("/predict")
def predict_diet(profile: HealthProfile):
    if not model or not encoders or not target_le:
        raise HTTPException(status_code=500, detail="Models not loaded properly.")
    
    try:
        # Encode inputs
        input_data = {
            'Age': [profile.Age],
            'Gender': [encoders['Gender'].transform([profile.Gender])[0]],
            'BMI': [profile.BMI],
            'Disease_Type': [encoders['Disease_Type'].transform([profile.Disease_Type])[0]],
            'Severity': [encoders['Severity'].transform([profile.Severity])[0]],
            'Physical_Activity_Level': [encoders['Physical_Activity_Level'].transform([profile.Physical_Activity_Level])[0]],
            'Cholesterol_mg/dL': [profile.Cholesterol_mg_dL],
            'Glucose_mg/dL': [profile.Glucose_mg_dL]
        }
        
        df = pd.DataFrame(input_data)
        
        # Predict
        res_num = model.predict(df)[0]
        diet_name = target_le.inverse_transform([res_num])[0]
        
        # Fetch meal distribution
        meal_plan = MEAL_TEMPLATES.get(diet_name, MEAL_TEMPLATES['Balanced'])
        total_calories = sum(meal['calories'] for meal in meal_plan.values())
        
        # Generate AI Tips based on profile
        ai_tips = []
        if profile.BMI > 25:
            ai_tips.append("Focus on a slight caloric deficit and increase cardiovascular activities to help reduce BMI.")
        elif profile.BMI < 18.5:
            ai_tips.append("Incorporate more calorie-dense, nutritious foods like nuts, avocados, and complex carbs to reach a healthy weight.")
        else:
            ai_tips.append("Your BMI is in a healthy range. Focus on maintaining a balanced intake and consistent activity.")
            
        if profile.Disease_Type == 'Diabetes':
            ai_tips.append("Prioritize low-glycemic foods and monitor your glucose levels regularly after meals.")
        elif profile.Disease_Type == 'Hypertension':
            ai_tips.append("Keep your sodium intake strictly under control and ensure you're getting enough potassium from greens.")
            
        if profile.Physical_Activity_Level == 'Sedentary':
            ai_tips.append("Try adding short 10-minute walks after major meals to improve metabolism and digestion.")
            
        # Ensure at least 3 tips are returned
        if len(ai_tips) < 3:
            ai_tips.append("Hydration is key—aim for at least 8 glasses of water a day to support digestion.")

        return {
            "recommended_diet": diet_name.replace('_', ' '),
            "total_target_calories": total_calories,
            "meals": meal_plan,
            "ai_tips": ai_tips,
            "macro_distribution": {
                "Protein": "30%",
                "Carbs": "40%" if diet_name != "Low_Carb" else "20%",
                "Fats": "30%" if diet_name != "Low_Carb" else "50%"
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error predicting diet: {str(e)}")

# To run: uvicorn main:app --reload --port 8000
