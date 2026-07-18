from pathlib import Path
import joblib
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "saved_models"

best_model = joblib.load(MODEL_DIR / "best_model.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
target_encoder = joblib.load(MODEL_DIR / "target_encoder.pkl")

protocol_encoder = joblib.load(MODEL_DIR / "protocol_encoder.pkl")
service_encoder = joblib.load(MODEL_DIR / "service_encoder.pkl")
flag_encoder = joblib.load(MODEL_DIR / "flag_encoder.pkl")


 
def preprocess(df):

    data = df.copy()

    data["protocol_type"] = protocol_encoder.transform(data["protocol_type"])
    data["service"] = service_encoder.transform(data["service"])
    data["flag"] = flag_encoder.transform(data["flag"])

    return data

def predict(features):

    input_data = pd.DataFrame([features])

    input_data = preprocess(input_data)

    prediction = best_model.predict(input_data)

    prediction = target_encoder.inverse_transform(prediction)

    return prediction[0]


def predict_dataframe(df):

    input_data = preprocess(df)

    predictions = best_model.predict(input_data)

    predictions = target_encoder.inverse_transform(predictions)

    return predictions


if __name__ == "__main__":

    sample = {
        "duration": 0,
        "protocol_type": "tcp",
        "service": "http",
        "flag": "SF",
        "src_bytes": 181,
        "dst_bytes": 5450,
        "land": 0,
        "wrong_fragment": 0,
        "urgent": 0,
        "hot": 0,
        "num_failed_logins": 0,
        "logged_in": 1,
        "num_compromised": 0,
        "root_shell": 0,
        "su_attempted": 0,
        "num_root": 0,
        "num_file_creations": 0,
        "num_shells": 0,
        "num_access_files": 0,
        "num_outbound_cmds": 0,
        "is_host_login": 0,
        "is_guest_login": 0,
        "count": 8,
        "srv_count": 8,
        "serror_rate": 0,
        "srv_serror_rate": 0,
        "rerror_rate": 0,
        "srv_rerror_rate": 0,
        "same_srv_rate": 1,
        "diff_srv_rate": 0,
        "srv_diff_host_rate": 0,
        "dst_host_count": 9,
        "dst_host_srv_count": 9,
        "dst_host_same_srv_rate": 1,
        "dst_host_diff_srv_rate": 0,
        "dst_host_same_src_port_rate": 0.11,
        "dst_host_srv_diff_host_rate": 0,
        "dst_host_serror_rate": 0,
        "dst_host_srv_serror_rate": 0,
        "dst_host_rerror_rate": 0,
        "dst_host_srv_rerror_rate": 0
    }

    print(predict(sample))