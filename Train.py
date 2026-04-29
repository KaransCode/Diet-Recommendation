import streamlit as st
import pandas as pd
import joblib

# 1. Models aur Encoders load karein
try:
    model = joblib.load('diet_model.pkl')
    encoders = joblib.load('encoders.pkl')
    target_le = joblib.load('target_encoder.pkl')
except:
    st.error("Error: Model files nahi mili. Pehle train.py run karein!")

# 2. Diet Details Database (Recommendation System Logic)
diet_details = {
    'Low_Carb': {
        'foods': "Ande, Paneer, Chicken, Badam, Hari Sabziyan.",
        'avoid': "Chawal, Roti, Chini, Meethe phal.",
        'tip': "Protein intake badhayein aur carbs kam karein."
    },
    'Low_Sodium': {
        'foods': "Taaza phal, Dahi, Bina namak ke nuts, Dal.",
        'avoid': "Achaar, Papad, Junk food, Packet waala khana.",
        'tip': "Khane mein namak ki matra kam rakhein (BP ke liye)."
    },
    'Balanced': {
        'foods': "Ghar ka khana, Dal-Roti-Sabzi, Salad.",
        'avoid': "Bahar ka oily khana aur cold drinks.",
        'tip': "Portion control karein aur active rahein."
    },
    'Low_Sugar': {
        'foods': "Oats, Methi, Karela, Jamun, Whole grains.",
        'avoid': "Mithai, Sugar wale juice, Safed chawal.",
        'tip': "Khane ke baad thodi der walk zaroori hai."
    }
}

# 3. UI Page Configuration
st.set_page_config(page_title="AI Diet Advisor", page_icon="🥗", layout="wide")

st.title("🥗 AI Personalized Diet Recommendation System")
st.markdown("---")

# 4. Sidebar for Input
st.sidebar.header("📋 Patient Information")

age = st.sidebar.number_input("Age", 1, 100, 30)
gender = st.sidebar.selectbox("Gender", encoders['Gender'].classes_)
bmi = st.sidebar.slider("BMI Score", 10.0, 50.0, 22.0)
disease = st.sidebar.selectbox("Bimari (Disease)", encoders['Disease_Type'].classes_)
severity = st.sidebar.selectbox("Severity", encoders['Severity'].classes_)
activity = st.sidebar.selectbox("Activity Level", encoders['Physical_Activity_Level'].classes_)
glucose = st.sidebar.number_input("Glucose Level (mg/dL)", 70, 300, 100)
cholesterol = st.sidebar.number_input("Cholesterol (mg/dL)", 100, 400, 180)

# 5. Prediction Logic
if st.sidebar.button("Get My Diet Plan"):
    # Input data ko encode karna (Numbers mein badalna)
    input_dict = {
        'Age': [age],
        'Gender': [encoders['Gender'].transform([gender])[0]],
        'BMI': [bmi],
        'Disease_Type': [encoders['Disease_Type'].transform([disease])[0]],
        'Severity': [encoders['Severity'].transform([severity])[0]],
        'Physical_Activity_Level': [encoders['Physical_Activity_Level'].transform([activity])[0]],
        'Cholesterol_mg/dL': [cholesterol],
        'Glucose_mg/dL': [glucose]
    }
    
    input_df = pd.DataFrame(input_dict)
    
    # Model prediction
    pred_idx = model.predict(input_df)[0]
    final_diet = target_le.inverse_transform([pred_idx])[0]
    
    # --- UI/UX RESULT DISPLAY ---
    st.header(f"Recommended Diet: {final_diet.replace('_', ' ')}")
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.success("### ✅ Kya Khayein?")
        st.write(diet_details.get(final_diet, {}).get('foods', "Healthy foods khayein."))
        
    with col2:
        st.error("### ❌ Kya Na Khayein?")
        st.write(diet_details.get(final_diet, {}).get('avoid', "Junk food avoid karein."))
        
    with col3:
        st.info("### 💡 Health Tip")
        st.write(diet_details.get(final_diet, {}).get('tip', "Fit rahein!"))
    
    # BMI Health Meter
    if bmi > 25:
        st.warning(f"Aapka BMI ({bmi}) Weight zyada dikha raha hai. Thodi exercise badhayein.")
    elif bmi < 18.5:
        st.warning(f"Aapka BMI ({bmi}) Underweight hai. Diet par dhyan dein.")
    else:
        st.balloons()
        st.success("Aapka BMI normal hai! Keep it up.")