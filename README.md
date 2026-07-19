# NET-Sentinel

NET-Sentinel is a web application that uses a machine learning model to classify network traffic as **Normal** or **Attack**.

The project is built using **Flask** for the backend and **XGBoost** for prediction. Users can upload an NSL-KDD dataset file through the web interface, and the application processes the data, predicts each network connection, and displays the results using summary statistics and charts.

**Live Demo:** https://net-sentinel-4cmh.onrender.com/

---

## Features

- Upload NSL-KDD dataset files
- Classify network connections as **Normal** or **Attack**
- Display total, normal, and attack connections
- Visualize results using charts
- Download prediction results
- Fully deployed on Render

---

## Tech Stack

### Machine Learning
- Python
- XGBoost
- Scikit-learn
- Pandas
- NumPy

### Backend
- Flask

### Frontend
- HTML
- CSS
- JavaScript
- Chart.js

### Deployment
- GitHub
- Render

---

## Project Structure

```
NET-Sentinel
│
├── app.py
├── data/
├── notebooks/
├── saved_models/
├── static/
├── templates/
├── utils/
└── requirements.txt
```

---

## How It Works

1. Upload an NSL-KDD dataset file.
2. The uploaded data is preprocessed using the saved encoders.
3. The trained XGBoost model predicts every network connection.
4. The application displays:
   - Total Records
   - Normal Connections
   - Attack Connections
   - Traffic Distribution Charts
   - Prediction Table

---

## Running Locally

Clone the repository

```bash
git clone https://github.com/PriyanshuGupta-1/NET-Sentinel.git
```

Move into the project directory

```bash
cd NET-Sentinel
```

Install the required packages

```bash
pip install -r requirements.txt
```

Run the application

```bash
python app.py
```

Open your browser and visit

```
http://127.0.0.1:5000
```

---

## Screenshots

### Home Page

> Add screenshot here

### Analysis Dashboard

> Add screenshot here

---

## Future Improvements

- Support multi-class attack prediction
- Real-time packet capture and analysis
- Prediction history
- REST API for external applications

---

## Author

**Priyanshu Gupta**