import requests
import json

# Test the prediction API
def test_prediction():
    url = "http://127.0.0.1:5000/predict"
    
    # Test data
    test_data = {
        "age": 30,
        "sex": "male",
        "bmi": 25.5,
        "children": 2,
        "smoker": "no",
        "region": "northeast"
    }
    
    try:
        response = requests.post(url, json=test_data)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ API Test Successful!")
            print(f"Prediction: ${result['prediction']:,.2f}")
            print(f"Message: {result['message']}")
        else:
            print(f"❌ API Test Failed! Status code: {response.status_code}")
            print(f"Error: {response.json()}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to Flask server. Make sure it's running on port 5000.")
    except Exception as e:
        print(f"❌ Error occurred: {str(e)}")

def test_model_info():
    url = "http://127.0.0.1:5000/api/model-info"
    
    try:
        response = requests.get(url)
        
        if response.status_code == 200:
            result = response.json()
            print("\n✅ Model Info API Test Successful!")
            print(f"Model Type: {result['model_type']}")
            print(f"Features: {', '.join(result['features'])}")
            print(f"Available regions: {', '.join(result['categorical_mappings']['region'])}")
        else:
            print(f"❌ Model Info API Test Failed! Status code: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to Flask server. Make sure it's running on port 5000.")
    except Exception as e:
        print(f"❌ Error occurred: {str(e)}")

if __name__ == "__main__":
    print("Testing Medical Insurance Cost Prediction API...\n")
    test_prediction()
    test_model_info()