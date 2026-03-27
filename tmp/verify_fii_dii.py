import requests
import json

def verify_api():
    url = "http://localhost:8000/api/fii-dii"
    try:
        response = requests.get(url)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print("API Response (first item):")
            print(json.dumps(data[0], indent=2))
            
            required_keys = ["date", "nifty", "niftyChange", "fiiCash", "diiCash", "fiiFuture", "fiiOption"]
            for key in required_keys:
                if key not in data[0]:
                    print(f"MISSING KEY: {key}")
                else:
                    print(f"Found key: {key} = {data[0][key]}")
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Failed to connect to API: {e}")

if __name__ == "__main__":
    verify_api()
