import requests
from cachetools import cached, TTLCache

# Cache crypto data for 5 minutes (300 seconds)
cache = TTLCache(maxsize=10, ttl=300)

@cached(cache)
def get_crypto_prices() -> dict:
    """
    Fetches real-time cryptocurrency prices using CoinGecko's free API.
    Provides a fallback if the API is unreachable.
    """
    try:
        url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,ripple&vs_currencies=inr,usd&include_24hr_change=true"
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            # Format nicely for the frontend dashboard
            formatted = []
            for coin, info in data.items():
                formatted.append({
                    "name": coin.capitalize(),
                    "price": f"₹{info.get('inr', 0):,}",
                    "change": f"{info.get('inr_24h_change', 0):.2f}%",
                    "up": info.get('inr_24h_change', 0) >= 0
                })
            return formatted
    except Exception as e:
        print(f"CoinGecko API Error: {e}")
        
    # Fallback mock data
    return [
        {"name": "Bitcoin", "price": "₹5,540,200", "change": "+2.40%", "up": True},
        {"name": "Ethereum", "price": "₹280,500", "change": "-1.20%", "up": False},
        {"name": "Solana", "price": "₹12,450", "change": "+5.80%", "up": True},
        {"name": "Ripple", "price": "₹45.60", "change": "+0.50%", "up": True}
    ]
