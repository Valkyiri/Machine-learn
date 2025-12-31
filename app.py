from flask import Flask, request, jsonify, render_template
import pandas as pd
import numpy as np
import joblib
import os

app = Flask(__name__)

# Load the trained model and label encoders
try:
    model = joblib.load('models/rf_model.pkl')
    label_encoders = joblib.load('models/label_encoders.pkl')
    feature_names = joblib.load('models/feature_names.pkl')
    print("✅ Model and encoders loaded successfully!")
except FileNotFoundError:
    print("❌ Model files not found. Please run train_model.py first.")
    exit(1)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get data from the form
        data = request.get_json()
        
        # Extract features
        age = int(data['age'])
        sex = data['sex']
        bmi = float(data['bmi'])
        children = int(data['children'])
        smoker = data['smoker']
        region = data['region']
        
        # Validate inputs
        if age < 0 or age > 120:
            return jsonify({'error': 'Age must be between 0 and 120'}), 400
        if bmi < 10 or bmi > 60:
            return jsonify({'error': 'BMI must be between 10 and 60'}), 400
        if children < 0 or children > 20:
            return jsonify({'error': 'Number of children must be between 0 and 20'}), 400
        
        # Encode categorical variables
        sex_encoded = label_encoders['sex'].transform([sex])[0]
        smoker_encoded = label_encoders['smoker'].transform([smoker])[0]
        region_encoded = label_encoders['region'].transform([region])[0]
        
        # Create feature array
        features = np.array([[age, sex_encoded, bmi, children, smoker_encoded, region_encoded]])
        
        # Create DataFrame with proper column names
        features_df = pd.DataFrame(features, columns=feature_names)
        
        # Make prediction
        prediction = model.predict(features_df)[0]
        
        # Round to 2 decimal places
        prediction = round(float(prediction), 2)
        
        return jsonify({
            'prediction': prediction,
            'message': f'Predicted annual medical insurance cost: ${prediction:,.2f}'
        })
        
    except KeyError as e:
        return jsonify({'error': f'Missing required field: {str(e)}'}), 400
    except ValueError as e:
        return jsonify({'error': f'Invalid input value: {str(e)}'}), 400
    except Exception as e:
        return jsonify({'error': f'An error occurred: {str(e)}'}), 500

@app.route('/api/model-info', methods=['GET'])
def model_info():
    """Get model information"""
    return jsonify({
        'model_type': 'Random Forest Regressor',
        'features': feature_names,
        'categorical_mappings': {
            'sex': label_encoders['sex'].classes_.tolist(),
            'smoker': label_encoders['smoker'].classes_.tolist(),
            'region': label_encoders['region'].classes_.tolist()
        }
    })

if __name__ == '__main__':
    # Create templates directory if it doesn't exist
    os.makedirs('templates', exist_ok=True)
    os.makedirs('static', exist_ok=True)
    
    app.run(debug=True, host='0.0.0.0', port=5000)