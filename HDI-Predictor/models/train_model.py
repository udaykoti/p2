import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error
import pickle
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_CSV = os.path.join(BASE_DIR, 'dataset', 'hdi_raw.csv')
PROCESSED_CSV = os.path.join(BASE_DIR, 'dataset', 'hdi_data.csv')
MODEL_PATH = os.path.join(BASE_DIR, 'model.pkl')

def load_and_process():
    df = pd.read_csv(RAW_CSV, encoding='latin-1')

    years = list(range(2005, 2022))
    records = []

    for _, row in df.iterrows():
        country = row['Country']
        group = row['Human Development Groups']
        for year in years:
            le_col = f'Life Expectancy at Birth ({year})'
            eys_col = f'Expected Years of Schooling ({year})'
            mys_col = f'Mean Years of Schooling ({year})'
            gni_col = f'Gross National Income Per Capita ({year})'
            hdi_col = f'Human Development Index ({year})'

            if all(c in df.columns for c in [le_col, eys_col, mys_col, gni_col, hdi_col]):
                life_exp = row[le_col]
                expected_school = row[eys_col]
                mean_school = row[mys_col]
                gni = row[gni_col]
                hdi = row[hdi_col]

                if pd.notna(life_exp) and pd.notna(expected_school) and pd.notna(mean_school) and pd.notna(gni) and pd.notna(hdi):
                    records.append({
                        'Country': country,
                        'Year': year,
                        'Life Expectancy': life_exp,
                        'Expected Years of Schooling': expected_school,
                        'Mean Years of Schooling': mean_school,
                        'GNI Per Capita': gni,
                        'HDI Score': hdi,
                        'HDI Group': group
                    })

    processed = pd.DataFrame(records)
    processed.to_csv(PROCESSED_CSV, index=False)
    print(f"Processed dataset: {len(processed)} records from {processed['Country'].nunique()} countries")
    return processed


def train_model(df):
    features = ['Life Expectancy', 'Expected Years of Schooling', 'Mean Years of Schooling', 'GNI Per Capita']
    X = df[features].values
    y = df['HDI Score'].values

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = LinearRegression()
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)

    r2 = r2_score(y_test, y_pred)
    mae = mean_absolute_error(y_test, y_pred)
    mse = mean_squared_error(y_test, y_pred)
    rmse = np.sqrt(mse)

    print("\n--- Model Performance ---")
    print(f"R2 Score:    {r2:.6f}")
    print(f"MAE:         {mae:.6f}")
    print(f"MSE:         {mse:.6f}")
    print(f"RMSE:        {rmse:.6f}")

    print("\n--- Feature Coefficients ---")
    for feat, coef in zip(features, model.coef_):
        print(f"  {feat}: {coef:.8f}")
    print(f"  Intercept: {model.intercept_:.8f}")

    with open(MODEL_PATH, 'wb') as f:
        pickle.dump(model, f)

    print(f"\nModel saved to {MODEL_PATH}")

    loaded = pickle.load(open(MODEL_PATH, 'rb'))
    sample = X_test[:3]
    original_pred = model.predict(sample)
    loaded_pred = loaded.predict(sample)
    assert np.allclose(original_pred, loaded_pred), "Pickle verification FAILED"
    print("Pickle verification PASSED")

    return model, r2, mae, mse, rmse


if __name__ == '__main__':
    df = load_and_process()
    train_model(df)
