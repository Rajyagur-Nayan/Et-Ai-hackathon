import yfinance as yf
import random
import time
from cachetools import TTLCache
from typing import List, Dict, Any

# Mandatory Caching System (60 seconds)
market_cache = TTLCache(maxsize=10, ttl=60)

# Constants
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
}

VALID_INDICES = {
    "^NSEI": "NIFTY 50",
    "^BSESN": "SENSEX",
    "^NSEBANK": "BANK NIFTY"
}

IT_STOCKS = [
    "TCS.NS",
    "INFY.NS",
    "WIPRO.NS",
    "HCLTECH.NS",
    "TECHM.NS"
]

def safe_fetch(symbol: str, retries: int = 2) -> Dict[str, Any]:
    """
    Robust function to fetch data for a single symbol with retries and headers.
    """
    for attempt in range(retries + 1):
        try:
            stock = yf.Ticker(symbol, session=None) # yf creates session internally, session param can be custom
            # Fetch last 2 days to calculate change
            df = stock.history(period="2d", interval="1d")
            
            if df.empty or len(df) < 1:
                if attempt < retries:
                    time.sleep(1) # Delay before retry
                    continue
                return None

            # Handle edge case where only 1 day is returned
            latest_price = df['Close'].iloc[-1]
            if len(df) >= 2:
                prev_price = df['Close'].iloc[-2]
                change = latest_price - prev_price
                percent_change = (change / prev_price) * 100
            else:
                # If only 1 day available, use Open vs Close for nominal change or 0
                change = latest_price - df['Open'].iloc[-1]
                percent_change = (change / df['Open'].iloc[-1]) * 100 if df['Open'].iloc[-1] != 0 else 0

            return {
                "name": VALID_INDICES.get(symbol, symbol),
                "price": round(float(latest_price), 2),
                "change": round(float(change), 2),
                "percent": round(float(percent_change), 2)
            }

        except Exception as e:
            if attempt < retries:
                print(f"Fetch attempt {attempt+1} failed for {symbol}: {e}. Retrying...")
                time.sleep(1)
                continue
            print(f"All fetch attempts failed for {symbol}: {e}")
            return None
    return None

def get_market_indices_data() -> List[Dict[str, Any]]:
    """
    Aggregates indices data with custom logic for NIFTY IT.
    """
    if "data" in market_cache:
        return market_cache["data"]

    results = []

    # 1. Fetch main Indices
    for symbol in VALID_INDICES:
        data = safe_fetch(symbol)
        if data:
            results.append(data)

    # 2. Calculate NIFTY IT (Custom approx)
    it_results = []
    for symbol in IT_STOCKS:
        data = safe_fetch(symbol)
        if data:
            it_results.append(data)

    if it_results:
        # Calculate averages for current price, change, and percentage
        avg_price = sum(d['price'] for d in it_results) / len(it_results)
        avg_change = sum(d['change'] for d in it_results) / len(it_results)
        avg_percent = sum(d['percent'] for d in it_results) / len(it_results)
        
        results.append({
            "name": "NIFTY IT (approx)",
            "price": round(avg_price, 2),
            "change": round(avg_change, 2),
            "percent": round(avg_percent, 2)
        })

    market_cache["data"] = results
    return results
