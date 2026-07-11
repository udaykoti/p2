from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from models.predict import predict_hdi

app = Flask(__name__)
CORS(app)
app.secret_key = os.environ.get('SECRET_KEY', 'hdi-predictor-dev-key-2024')


@app.route('/api/health')
def health():
    return jsonify({'status': 'ok'})


@app.route('/api/predict', methods=['POST'])
def api_predict():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400

        life_expectancy = float(data.get('life_expectancy', 0))
        expected_schooling = float(data.get('expected_schooling', 0))
        mean_schooling = float(data.get('mean_schooling', 0))
        gni_per_capita = float(data.get('gni_per_capita', 0))

        if not (20 <= life_expectancy <= 90):
            return jsonify({'error': 'Life expectancy must be between 20 and 90 years'}), 400
        if not (0 <= expected_schooling <= 25):
            return jsonify({'error': 'Expected years of schooling must be between 0 and 25'}), 400
        if not (0 <= mean_schooling <= 20):
            return jsonify({'error': 'Mean years of schooling must be between 0 and 20'}), 400
        if not (100 <= gni_per_capita <= 200000):
            return jsonify({'error': 'GNI per capita must be between 100 and 200,000'}), 400

        hdi_score, category, color = predict_hdi(
            life_expectancy, expected_schooling, mean_schooling, gni_per_capita
        )

        features = {
            'life_expectancy': {'value': life_expectancy, 'weight': 0.00641793, 'contribution': round(life_expectancy * 0.00641793, 4)},
            'expected_schooling': {'value': expected_schooling, 'weight': 0.01368173, 'contribution': round(expected_schooling * 0.01368173, 4)},
            'mean_schooling': {'value': mean_schooling, 'weight': 0.01658400, 'contribution': round(mean_schooling * 0.01658400, 4)},
            'gni_per_capita': {'value': gni_per_capita, 'weight': 0.00000115, 'contribution': round(gni_per_capita * 0.00000115, 4)},
        }

        return jsonify({
            'hdi_score': round(hdi_score, 3),
            'category': category,
            'color': color,
            'features': features,
            'inputs': {
                'life_expectancy': life_expectancy,
                'expected_schooling': expected_schooling,
                'mean_schooling': mean_schooling,
                'gni_per_capita': gni_per_capita
            }
        })

    except (TypeError, ValueError) as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'An unexpected error occurred'}), 500


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)
