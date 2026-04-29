import streamlit as st
import pandas as pd
import joblib

# 1. Page Configuration
st.set_page_config(page_title="VitalEat AI", page_icon="🥗", layout="wide")

# Custom CSS for better UI
st.markdown("""
    <style>
    .main { background-color: #f0f2f6; }
    .stButton>button {
        width: 100%;
        border-radius: 20px;
        height: 3em;
        background-color: #2ecc71;
        color: white;
        font-weight: bold;
    }
    .result-card {
        background-color: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    </style>
    """, unsafe_allow_html=True)

# 2. Load Models
model = joblib.load('diet_model.pkl')
encoders = joblib.load('encoders.pkl')
target_le = joblib.load('target_encoder.pkl')

# Diet Database
diet_details = {
    'Low_Carb': {'foods': "🍳 Eggs, Paneer, Chicken, Leafy Greens", 'avoid': "🍚 Rice, Roti, Sugar", 'color': '#3498db'},
    'Low_Sodium': {'foods': "🍎 Fresh Fruits, Yogurt, Raw Nuts", 'avoid': "🥨 Pickles, Chips, Salted Snacks", 'color': '#e67e22'},
    'Balanced': {'foods': "🍱 Homemade Dal, Roti, Veggies, Salad", 'avoid': "🍔 Fast Food, Soda", 'color': '#2ecc71'},
    'Low_Sugar': {'foods': "🥗 Oats, Bitter Gourd, Jamun, Whole Grains", 'avoid': "🍰 Sweets, Fruit Juices", 'color': '#9b59b6'}
}

# 3. Header
st.title("🥗 VitalEat: Your AI Nutritionist")
st.write("Personalized health plans powered by Machine Learning")
st.divider()

# 4. Layout: Inputs in Sidebar, Dashboard in Main
st.sidebar.image("https://cdn-icons-png.flaticon.com/512/3845/3845868.png", width=100)
st.sidebar.header("User Profile")

with st.sidebar:
    age = st.number_input("Age", 1, 100, 30)
    gender = st.selectbox("Gender", encoders['Gender'].classes_)
    bmi = st.slider("BMI Score", 10.0, 50.0, 22.0)
    disease = st.selectbox("Current Condition", encoders['Disease_Type'].classes_)
    severity = st.selectbox("Severity", encoders['Severity'].classes_)
    activity = st.selectbox("Activity Level", encoders['Physical_Activity_Level'].classes_)
    glucose = st.number_input("Glucose (mg/dL)", 70, 300, 100)
    cholesterol = st.number_input("Cholesterol (mg/dL)", 100, 400, 180)
    
    predict_btn = st.button("Generate Diet Plan")

# 5. Dashboard Logic
if predict_btn:
    # Prediction
    input_data = pd.DataFrame({
        'Age': [age], 'Gender': [encoders['Gender'].transform([gender])[0]],
        'BMI': [bmi], 'Disease_Type': [encoders['Disease_Type'].transform([disease])[0]],
        'Severity': [encoders['Severity'].transform([severity])[0]],
        'Physical_Activity_Level': [encoders['Physical_Activity_Level'].transform([activity])[0]],
        'Cholesterol_mg/dL': [cholesterol], 'Glucose_mg/dL': [glucose]
    })
    
    res_num = model.predict(input_data)[0]
    diet_name = target_le.inverse_transform([res_num])[0]
    plan = diet_details.get(diet_name, diet_details['Balanced'])

    # --- VISUAL DASHBOARD ---
    st.subheader("📊 Your Health Snapshot")
    m1, m2, m3 = st.columns(3)
    m1.metric("Glucose", f"{glucose} mg/dL", delta="High" if glucose > 140 else "Normal", delta_color="inverse")
    m2.metric("Cholesterol", f"{cholesterol}", delta="High" if cholesterol > 200 else "Normal", delta_color="inverse")
    m3.metric("BMI Status", f"{bmi}", delta="Overweight" if bmi > 25 else "Healthy")

    st.divider()

    # Result Section
    st.markdown(f"""
        <div style="background-color:{plan['color']}; padding:20px; border-radius:10px; color:white; text-align:center;">
            <h1>Recommended Diet: {diet_name.replace('_', ' ')}</h1>
        </div>
    """, unsafe_allow_html=True)

    st.write(" ") # Spacer
    
    c1, c2 = st.columns(2)
    with c1:
        st.info(f"### ✅ Include in Diet\n{plan['foods']}")
    with c2:
        st.error(f"### ❌ Strictly Avoid\n{plan['avoid']}")

    st.success(f"*💡 Pro Tip:* Base on your condition ({disease}), consistent hydration is key!")
else:
    # Welcome Screen
    st.image("https://img.freepik.com/free-vector/healthy-food-concept-illustration_114360-1430.jpg", width=400)
    st.write("👈 Fill in your details in the sidebar to get started!")