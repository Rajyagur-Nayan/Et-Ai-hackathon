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
    
    session = requests.Session()
    session.get("https://www.nseindia.com", headers=headers)
    
    response = session.get(url, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"Total items: {len(data)}")
        # Check unique categories
        categories = set(item.get("category") for item in data)
        print(f"Categories: {categories}")
        # Print first 10 items
        print(json.dumps(data[:10], indent=2))
    else:
        print(f"Error {response.status_code}: {response.text}")

if __name__ == "__main__":
    test_nse_fii_dii()
