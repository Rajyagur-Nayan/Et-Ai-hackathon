import requests

def get_mf_details(scheme_code: str) -> dict:
    try:
        response = requests.get(f"https://api.mfapi.in/mf/{scheme_code}", timeout=5)
        data = response.json()
        nav_history = data.get("data", [])
        
        current_nav = float(nav_history[0]["nav"]) if nav_history else 0
        nav_1yr_ago = float(nav_history[252]["nav"]) if len(nav_history) > 252 else current_nav
        nav_3yr_ago = float(nav_history[756]["nav"]) if len(nav_history) > 756 else current_nav
        
        return {
            "fund_name": data.get("meta", {}).get("scheme_name", ""),
            "fund_house": data.get("meta", {}).get("fund_house", ""),
            "current_nav": current_nav,
            "return_1yr": round(((current_nav - nav_1yr_ago) / nav_1yr_ago) * 100, 2) if nav_1yr_ago else 0,
            "return_3yr": round(((current_nav - nav_3yr_ago) / nav_3yr_ago * (1/3)) * 100, 2) if nav_3yr_ago else 0,
            "nav_history_30d": [float(d["nav"]) for d in nav_history[:30]]
        }
    except Exception as e:
        print(f"MF API Error: {e}")
        return {}

def search_funds(query: str) -> list:
    try:
        all_funds = requests.get("https://api.mfapi.in/mf", timeout=5).json()
        results = [f for f in all_funds if query.lower() in f["schemeName"].lower()]
        return results[:10]
    except:
        return []
