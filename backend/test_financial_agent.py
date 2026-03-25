import requests
import json

def test_financial_agent():
    url = "http://localhost:8000/api/v1/financial-agent/analyze"
    payload = {
        "age": 30,
        "income": 50000,
        "expenses": 30000,
        "savings": 200000,
        "goal": "retirement",
        "risk": "medium",
        "duration_years": 10
    }
    
    print(f"Testing {url}...")
    try:
        response = requests.post(url, json=payload)
        if response.status_code == 200:
            print("✅ Success!")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"❌ Failed: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_financial_agent()
