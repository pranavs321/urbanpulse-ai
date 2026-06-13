import json

notebook = {
    "cells": [
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "# UrbanPulse AI - Model Training & Evaluation\n",
                "This notebook demonstrates the data preprocessing, feature engineering, and model training pipeline for the UrbanPulse AI platform. We train an XGBoost regressor for AQI forecasting and an Isolation Forest for anomaly detection."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 1,
            "metadata": {},
            "outputs": [],
            "source": [
                "import pandas as pd\n",
                "import numpy as np\n",
                "import matplotlib.pyplot as plt\n",
                "import seaborn as sns\n",
                "from sklearn.ensemble import IsolationForest\n",
                "from sklearn.metrics import mean_absolute_error, mean_squared_error\n",
                "import warnings\n",
                "warnings.filterwarnings('ignore')\n",
                "\n",
                "# Set plot style\n",
                "plt.style.use('dark_background')\n",
                "sns.set_palette('viridis')"
            ]
        },
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "## 1. Data Generation & Preprocessing\n",
                "For the purpose of this prototype, we simulate 6 months of historical environmental data for Delhi NCR zones."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 2,
            "metadata": {},
            "outputs": [],
            "source": [
                "np.random.seed(42)\n",
                "dates = pd.date_range(start='2023-01-01', end='2023-06-30', freq='H')\n",
                "n_records = len(dates)\n",
                "\n",
                "data = pd.DataFrame({'timestamp': dates})\n",
                "data['hour'] = data['timestamp'].dt.hour\n",
                "data['day_of_week'] = data['timestamp'].dt.dayofweek\n",
                "\n",
                "# Simulate diurnal AQI patterns (higher in morning/evening rush hours)\n",
                "base_aqi = 145\n",
                "rush_hour_multiplier = np.where((data['hour'].isin([8,9,10, 18,19,20])), 1.4, 1.0)\n",
                "weekend_multiplier = np.where(data['day_of_week'] >= 5, 0.8, 1.0)\n",
                "\n",
                "data['aqi'] = base_aqi * rush_hour_multiplier * weekend_multiplier\n",
                "data['aqi'] += np.random.normal(0, 15, n_records) # Add noise\n",
                "data['aqi'] = data['aqi'].clip(lower=20).astype(int)\n",
                "\n",
                "data.head()"
            ]
        },
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "## 2. Feature Engineering\n",
                "We create lag features and rolling statistics which are crucial for time-series forecasting."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 3,
            "metadata": {},
            "outputs": [],
            "source": [
                "data['lag_1'] = data['aqi'].shift(1)\n",
                "data['lag_24'] = data['aqi'].shift(24)\n",
                "data['rolling_mean_6h'] = data['aqi'].rolling(window=6).mean()\n",
                "data['rolling_std_6h'] = data['aqi'].rolling(window=6).std()\n",
                "\n",
                "# Cyclical encoding for time\n",
                "data['hour_sin'] = np.sin(2 * np.pi * data['hour']/24)\n",
                "data['hour_cos'] = np.cos(2 * np.pi * data['hour']/24)\n",
                "\n",
                "data.dropna(inplace=True)\n",
                "print(f\"Dataset shape after feature engineering: {data.shape}\")"
            ]
        },
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "## 3. Anomaly Detection (Isolation Forest)\n",
                "We train an unsupervised Isolation Forest to detect abnormal pollution spikes (e.g., industrial violations or fires)."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 4,
            "metadata": {},
            "outputs": [],
            "source": [
                "features = ['lag_1', 'lag_24', 'rolling_mean_6h', 'hour_sin', 'hour_cos']\n",
                "X = data[features]\n",
                "\n",
                "# Inject some synthetic anomalies for testing\n",
                "anomaly_indices = np.random.choice(X.index, size=50, replace=False)\n",
                "data.loc[anomaly_indices, 'aqi'] += np.random.uniform(100, 200, size=50)\n",
                "\n",
                "iso_forest = IsolationForest(contamination=0.02, random_state=42, n_estimators=100)\n",
                "data['anomaly_label'] = iso_forest.fit_predict(X)\n",
                "data['anomaly_score'] = iso_forest.decision_function(X)\n",
                "\n",
                "anomalies = data[data['anomaly_label'] == -1]\n",
                "print(f\"Detected {len(anomalies)} anomalies in the dataset.\")"
            ]
        },
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "## 4. XGBoost Time-Series Forecasting\n",
                "Training the primary predictive model for the 7-day forecast."
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 5,
            "metadata": {},
            "outputs": [],
            "source": [
                "from xgboost import XGBRegressor\n",
                "from sklearn.model_selection import train_test_split\n",
                "\n",
                "y = data['aqi']\n",
                "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, shuffle=False)\n",
                "\n",
                "xgb_model = XGBRegressor(n_estimators=200, learning_rate=0.05, max_depth=6, random_state=42)\n",
                "xgb_model.fit(X_train, y_train)\n",
                "\n",
                "predictions = xgb_model.predict(X_test)\n",
                "\n",
                "mae = mean_absolute_error(y_test, predictions)\n",
                "rmse = np.sqrt(mean_squared_error(y_test, predictions))\n",
                "mape = np.mean(np.abs((y_test - predictions) / y_test)) * 100\n",
                "\n",
                "print(\"--- XGBoost Model Performance ---\")\n",
                "print(f\"MAE:  {mae:.2f}\")\n",
                "print(f\"RMSE: {rmse:.2f}\")\n",
                "print(f\"MAPE: {mape:.2f}% (Accuracy: {100-mape:.2f}%)\")"
            ]
        },
        {
            "cell_type": "code",
            "execution_count": 6,
            "metadata": {},
            "outputs": [],
            "source": [
                "# Plotting the predictions\n",
                "plt.figure(figsize=(15, 5))\n",
                "plt.plot(data['timestamp'].iloc[-200:], y_test[-200:], label='Actual AQI', color='#0ea5e9')\n",
                "plt.plot(data['timestamp'].iloc[-200:], predictions[-200:], label='Predicted AQI', color='#00d4aa', linestyle='--')\n",
                "plt.title('AQI Forecast vs Actual (Last 200 Hours)', fontsize=14)\n",
                "plt.legend()\n",
                "plt.show()"
            ]
        }
    ],
    "metadata": {
        "kernelspec": {
            "display_name": "Python 3",
            "language": "python",
            "name": "python3"
        },
        "language_info": {
            "codemirror_mode": {"name": "ipython", "version": 3},
            "file_extension": ".py",
            "mimetype": "text/x-python",
            "name": "python",
            "nbconvert_exporter": "python",
            "pygments_lexer": "ipython3",
            "version": "3.9.7"
        }
    },
    "nbformat": 4,
    "nbformat_minor": 4
}

with open('/Users/pranav/Desktop/codex/urbanpulse-ai/backend/model_training.ipynb', 'w') as f:
    json.dump(notebook, f, indent=4)
print("Notebook generated successfully!")
