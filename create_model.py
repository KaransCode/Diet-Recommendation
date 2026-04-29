import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

# 1. Load the actual dataset
df = pd.read_csv('diet_recommendations_dataset.csv')

# The application uses these specific features for prediction
features = ['Age', 'Gender', 'BMI', 'Disease_Type', 'Severity', 'Physical_Activity_Level', 'Cholesterol_mg/dL', 'Glucose_mg/dL']
target = 'Diet_Recommendation'

# Ensure no missing values in the required columns
df = df.dropna(subset=features + [target])

# 2. Encode Categorical Features
categorical_cols = ['Gender', 'Disease_Type', 'Severity', 'Physical_Activity_Level']
encoders = {}

for col in categorical_cols:
    le = LabelEncoder()
    # Fit and transform the categorical features
    df[col] = le.fit_transform(df[col].astype(str))
    encoders[col] = le

# Encode Target
target_le = LabelEncoder()
df['Diet_Encoded'] = target_le.fit_transform(df[target].astype(str))

# 3. Train a Model
X = df[features]
y = df['Diet_Encoded']

model = RandomForestClassifier(random_state=42)
model.fit(X, y)

# 4. Save Models and Encoders
joblib.dump(model, 'diet_model.pkl')
joblib.dump(encoders, 'encoders.pkl')
joblib.dump(target_le, 'target_encoder.pkl')

print("Models and Encoders have been successfully generated using your dataset and saved as .pkl files!")
