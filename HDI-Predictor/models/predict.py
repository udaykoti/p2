import pickle
import numpy as np
import os

MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'model.pkl')

model = None

def load_model():
    global model
    if model is None:
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
    return model


def classify_hdi(score):
    if score >= 0.800:
        return 'Very High Human Development', '#1b5e20'
    elif score >= 0.700:
        return 'High Human Development', '#2e7d32'
    elif score >= 0.550:
        return 'Medium Human Development', '#f57f17'
    else:
        return 'Low Human Development', '#b71c1c'


def predict_hdi(life_expectancy, expected_schooling, mean_schooling, gni_per_capita):
    mdl = load_model()
    features = np.array([[life_expectancy, expected_schooling, mean_schooling, gni_per_capita]])
    prediction = mdl.predict(features)[0]
    prediction = max(0.0, min(1.0, prediction))
    category, color = classify_hdi(prediction)
    return prediction, category, color
