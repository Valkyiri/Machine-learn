# Medical Insurance Cost Prediction - GUI Application

A web-based GUI application for predicting medical insurance costs using a trained Random Forest regression model.

## Features

- **User-friendly web interface** built with HTML, CSS, and JavaScript
- **Flask backend** serving the machine learning model
- **Real-time form validation** with helpful error messages
- **Responsive design** that works on desktop and mobile devices
- **Modern UI** with gradient backgrounds and smooth animations
- **Comprehensive input validation** for all form fields

## Project Structure

```
Medical-Insurance-Cost-Prediction/
├── app.py                    # Flask backend application
├── train_model.py            # Script to train and save the model
├── test_api.py              # API testing script
├── requirements_flask.txt   # Flask dependencies
├── templates/
│   └── index.html           # Main HTML template
├── static/
│   ├── style.css            # CSS styling
│   └── script.js            # JavaScript functionality
├── models/
│   ├── rf_model.pkl         # Trained Random Forest model
│   ├── label_encoders.pkl   # Label encoders for categorical variables
│   └── feature_names.pkl    # Feature names used by the model
└── Dataset/
    └── insurance.csv        # Training dataset
```

## Setup Instructions

### 1. Install Dependencies

```bash
pip install flask scikit-learn joblib requests
```

### 2. Train the Model

```bash
python train_model.py
```

This will:
- Load the insurance dataset
- Train a Random Forest regressor with optimal hyperparameters
- Save the model and preprocessing components

### 3. Start the Flask Application

```bash
python app.py
```

The application will start on `http://127.0.0.1:5000`

### 4. Test the API (Optional)

```bash
python test_api.py
```

## Usage

1. **Open the web application** in your browser at `http://127.0.0.1:5000`

2. **Fill in the form** with your information:
   - **Age**: Your age (0-120 years)
   - **Sex**: Male or Female
   - **BMI**: Body Mass Index (10-60)
   - **Children**: Number of children (0-20)
   - **Smoker**: Smoking status (Yes/No)
   - **Region**: Geographic region (Northeast, Northwest, Southeast, Southwest)

3. **Click "Predict Insurance Cost"** to get your prediction

4. **View the result** showing your estimated annual medical insurance cost

5. **Make another prediction** or dismiss errors as needed

## Technical Details

### Model Information

- **Algorithm**: Random Forest Regressor
- **Hyperparameters**: 
  - n_estimators: 200
  - max_depth: 20
  - min_samples_split: 2
  - min_samples_leaf: 1
- **Training Score**: 0.9771 (R² score)

### API Endpoints

- `GET /` - Main web interface
- `POST /predict` - Get insurance cost prediction
- `GET /api/model-info` - Get model information and feature mappings

### Input Validation

The application validates all inputs with appropriate ranges:
- Age: 0-120 years
- BMI: 10-60 (with helpful calculation tip)
- Children: 0-20
- All categorical fields are required

### Error Handling

- Comprehensive error messages for invalid inputs
- API connection error handling
- Form validation with real-time feedback

## Browser Compatibility

- Chrome/Chromium 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Notes

- This is a demonstration application for educational purposes
- Predictions are estimates based on historical data
- Actual insurance pricing depends on many additional factors
- The model was trained on a dataset of 1,338 insurance records

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `app.py` or kill the existing process
2. **Model files not found**: Run `python train_model.py` first
3. **Dependencies missing**: Install all required packages with pip

### Getting Help

Check the browser console for JavaScript errors and the Flask terminal for backend errors. The test script (`test_api.py`) can help verify API functionality.