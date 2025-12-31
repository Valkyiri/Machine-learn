// DOM elements
const form = document.getElementById('predictionForm');
const resultContainer = document.getElementById('resultContainer');
const predictionAmount = document.getElementById('predictionAmount');
const predictionMessage = document.getElementById('predictionMessage');
const loading = document.getElementById('loading');
const errorContainer = document.getElementById('errorContainer');
const errorMessage = document.getElementById('errorMessage');
const newPredictionBtn = document.getElementById('newPredictionBtn');
const dismissErrorBtn = document.getElementById('dismissErrorBtn');

// Form validation functions
function validateAge(age) {
    if (age === '' || age === null) return 'Age is required';
    if (age < 0 || age > 120) return 'Age must be between 0 and 120';
    return '';
}

function validateBMI(bmi) {
    if (bmi === '' || bmi === null) return 'BMI is required';
    if (bmi < 10 || bmi > 60) return 'BMI must be between 10 and 60';
    return '';
}

function validateChildren(children) {
    if (children === '' || children === null) return 'Number of children is required';
    if (children < 0 || children > 20) return 'Number of children must be between 0 and 20';
    return '';
}

function validateSelect(value, fieldName) {
    if (value === '' || value === null) return `${fieldName} is required`;
    return '';
}

// Real-time validation
function setupRealTimeValidation() {
    const ageInput = document.getElementById('age');
    const bmiInput = document.getElementById('bmi');
    const childrenInput = document.getElementById('children');
    const sexSelect = document.getElementById('sex');
    const smokerSelect = document.getElementById('smoker');
    const regionSelect = document.getElementById('region');

    ageInput.addEventListener('blur', () => {
        const error = validateAge(ageInput.value);
        document.getElementById('age-error').textContent = error;
    });

    bmiInput.addEventListener('blur', () => {
        const error = validateBMI(bmiInput.value);
        document.getElementById('bmi-error').textContent = error;
    });

    childrenInput.addEventListener('blur', () => {
        const error = validateChildren(childrenInput.value);
        document.getElementById('children-error').textContent = error;
    });

    sexSelect.addEventListener('change', () => {
        const error = validateSelect(sexSelect.value, 'Sex');
        document.getElementById('sex-error').textContent = error;
    });

    smokerSelect.addEventListener('change', () => {
        const error = validateSelect(smokerSelect.value, 'Smoking status');
        document.getElementById('smoker-error').textContent = error;
    });

    regionSelect.addEventListener('change', () => {
        const error = validateSelect(regionSelect.value, 'Region');
        document.getElementById('region-error').textContent = error;
    });
}

// Show/hide elements
function showLoading() {
    loading.style.display = 'block';
    resultContainer.style.display = 'none';
    errorContainer.style.display = 'none';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showResult(prediction, message) {
    predictionAmount.textContent = `$${prediction.toLocaleString()}`;
    predictionMessage.textContent = message;
    resultContainer.style.display = 'block';
    errorContainer.style.display = 'none';
    form.style.display = 'none';
}

function showError(error) {
    errorMessage.textContent = error;
    errorContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    hideLoading();
}

function hideError() {
    errorContainer.style.display = 'none';
}

function resetForm() {
    form.reset();
    resultContainer.style.display = 'none';
    errorContainer.style.display = 'none';
    form.style.display = 'block';
    
    // Clear error messages
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

// API call function
async function predictInsuranceCost(formData) {
    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Prediction failed');
        }

        return await response.json();
    } catch (error) {
        throw new Error(`Failed to get prediction: ${error.message}`);
    }
}

// Form submission handler
async function handleFormSubmit(event) {
    event.preventDefault();
    
    // Clear previous errors
    hideError();
    
    // Get form data
    const formData = {
        age: document.getElementById('age').value,
        sex: document.getElementById('sex').value,
        bmi: document.getElementById('bmi').value,
        children: document.getElementById('children').value,
        smoker: document.getElementById('smoker').value,
        region: document.getElementById('region').value
    };
    
    // Validate all fields
    const errors = {
        age: validateAge(formData.age),
        sex: validateSelect(formData.sex, 'Sex'),
        bmi: validateBMI(formData.bmi),
        children: validateChildren(formData.children),
        smoker: validateSelect(formData.smoker, 'Smoking status'),
        region: validateSelect(formData.region, 'Region')
    };
    
    // Display validation errors
    let hasErrors = false;
    Object.keys(errors).forEach(field => {
        if (errors[field]) {
            document.getElementById(`${field}-error`).textContent = errors[field];
            hasErrors = true;
        } else {
            document.getElementById(`${field}-error`).textContent = '';
        }
    });
    
    if (hasErrors) {
        return;
    }
    
    // Show loading state
    showLoading();
    
    try {
        // Make API call
        const result = await predictInsuranceCost(formData);
        
        // Show result
        hideLoading();
        showResult(result.prediction, result.message);
        
    } catch (error) {
        hideLoading();
        showError(error.message);
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Setup real-time validation
    setupRealTimeValidation();
    
    // Form submission
    form.addEventListener('submit', handleFormSubmit);
    
    // New prediction button
    newPredictionBtn.addEventListener('click', resetForm);
    
    // Dismiss error button
    dismissErrorBtn.addEventListener('click', hideError);
    
    // Prevent form submission on Enter key for better UX
    form.addEventListener('keypress', (event) => {
        if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') {
            event.preventDefault();
        }
    });
});

// Add some helpful functionality
function addBMICalculator() {
    const bmiInput = document.getElementById('bmi');
    const bmiGroup = bmiInput.closest('.form-group');
    
    // Create BMI calculator hint
    const bmiHint = document.createElement('div');
    bmiHint.className = 'bmi-calculator';
    bmiHint.innerHTML = `
        <small>💡 Tip: BMI = weight(kg) / height²(m²) or weight(lb) / height²(in²) × 703</small>
    `;
    bmiGroup.appendChild(bmiHint);
}

// Add BMI calculator on page load
document.addEventListener('DOMContentLoaded', addBMICalculator);