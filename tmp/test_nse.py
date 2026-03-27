import requests
import json

def test_nse_fii_dii():
    url = "https://www.nseindia.com/api/fiidiiTradeReact"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "*/*",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": "https://www.nseindia.com/reports-indices-fii-dii"
    }
    
    # NSE often requires visiting the home page first to set cookies
    session = requests.Session()
    session.get("https://www.nseindia.com", headers=headers)
    
    response = session.get(url, headers=headers)
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        print(json.dumps(response.json()[:2], indent=2))
    else:
        print(response.text)

if __name__ == "__main__":
    test_nse_fii_dii()
