import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Load the dataset
df = pd.read_csv('Dataset/insurance.csv')

# Create a copy for processing
df_processed = df.copy()

# Encode categorical variables
label_encoders = {}
categorical_columns = ['sex', 'smoker', 'region']

for col in categorical_columns:
    le = LabelEncoder()
    df_processed[col] = le.fit_transform(df_processed[col])
    label_encoders[col] = le

# Prepare features and target
X = df_processed.drop('charges', axis=1)
y = df_processed['charges']

# Train the Random Forest model with optimal hyperparameters
rf_model = RandomForestRegressor(
    n_estimators=200,
    max_depth=20,
    min_samples_split=2,
    min_samples_leaf=1,
    random_state=42,
    n_jobs=-1
)

# Fit the model
rf_model.fit(X, y)

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Save the model and label encoders
joblib.dump(rf_model, 'models/rf_model.pkl')
joblib.dump(label_encoders, 'models/label_encoders.pkl')

print("✅ Model trained and saved successfully!")
print(f"Model score on training data: {rf_model.score(X, y):.4f}")

# Save feature names for reference
feature_names = X.columns.tolist()
joblib.dump(feature_names, 'models/feature_names.pkl')

print("✅ Feature names saved!")
print("Features:", feature_names)