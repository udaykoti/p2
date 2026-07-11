# HDI Predictor

An end-to-end machine learning web application that predicts the **Human Development Index (HDI)** of any country based on four socio-economic indicators, using a Linear Regression model trained on official UNDP data.

## Features

- Predict HDI scores using Life Expectancy, Expected Years of Schooling, Mean Years of Schooling, and GNI Per Capita
- Real UNDP dataset covering 191 countries (2005-2021)
- Instant prediction with HDI category classification
- Responsive, professional Bootstrap 5 UI
- Sample data for quick testing (Norway, China, India, Niger)

## Tech Stack

- **Backend:** Python, Flask
- **ML:** Scikit-learn (Linear Regression), Pandas, NumPy
- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript
- **Serialization:** Pickle

## Model Performance

| Metric | Value |
|--------|-------|
| R² Score | 0.9804 |
| MAE | 0.0167 |
| MSE | 0.0005 |
| RMSE | 0.0219 |

## Quick Start

```bash
# Clone the repository
git clone <repo-url>
cd HDI-Predictor

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Train the model (creates model.pkl)
python models/train_model.py

# Run the application
python app.py
```

Open [http://localhost:5000](http://localhost:5000) in your browser.

## Project Structure

```
HDI-Predictor/
├── app.py                  # Flask application entry point
├── model.pkl               # Serialized trained Linear Regression model
├── requirements.txt        # Python dependencies
├── README.md
├── dataset/
│   ├── hdi_raw.csv         # Raw UNDP dataset (880 columns)
│   └── hdi_data.csv        # Processed training data (3,216 records)
├── models/
│   ├── train_model.py      # Model training pipeline
│   └── predict.py          # Prediction & classification logic
├── templates/
│   ├── base.html           # Shared layout (navbar, footer)
│   ├── index.html          # Home page
│   ├── predict.html        # Prediction form
│   ├── result.html         # Results display
│   └── about.html          # About & contact page
└── static/
    ├── css/style.css       # Custom styles
    └── js/script.js        # Form validation & interactivity
```

## HDI Classification

| Category | Score Range |
|----------|------------|
| Very High Human Development | ≥ 0.800 |
| High Human Development | 0.700 – 0.799 |
| Medium Human Development | 0.550 – 0.699 |
| Low Human Development | < 0.550 |

## Dataset

Data sourced from the **United Nations Development Programme (UNDP) Human Development Report 2021/2022**, containing HDI data for 191 countries spanning 1990-2021.

## License

MIT License
