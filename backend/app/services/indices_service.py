import yfinance as yf
import pandas as pd
from cachetools import TTLCache
from typing import List, Dict, Any
import time

# Cache response for 60 seconds
indices_cache = TTLCache(maxsize=10, ttl=60)

NSE_INDICES = {
    "Nifty 50": "^NSEI",
    "Nifty Bank": "^NSEBANK",
    "Nifty IT": "^CNXIT",
    "Nifty Auto": "^CNXAUTO",
    "Nifty FMCG": "^CNXFMCG",
    "Nifty Pharma": "^CNXPHARMA",
    "Nifty Metal": "^CNXMETAL",
    "Nifty Realty": "^CNXREALTY",
    "Nifty Energy": "^CNXENERGY",
    "Nifty Media": "^CNXMEDIA",
    "Nifty Next 50": "^NSMIDCP",
    "Nifty Midcap 100": "^CNXMID",
    "Nifty Smallcap 100": "^CNXSMALLCAP",
    "Nifty PSU Bank": "^CNXPSUBANK",
    "India VIX": "^INDIAVIX"
}

BSE_INDICES = {
    "S&P BSE SENSEX": "^BSESN",
    "S&P BSE 100": "BSE-100.BO",
    "S&P BSE 200": "BSE-200.BO",
    "S&P BSE 500": "BSE-500.BO",
    "S&P BSE MidCap": "BSE-MIDCAP.BO",
    "S&P BSE SmallCap": "BSE-SMLCAP.BO",
    "S&P BSE BANKEX": "BSE-BANK.BO",
    "S&P BSE IT": "BSE-IT.BO",
    "S&P BSE AUTO": "BSE-AUTO.BO",
    "S&P BSE OIL & GAS": "BSE-OIL.BO",
    "S&P BSE POWER": "BSE-POWER.BO",
    "S&P BSE METAL": "BSE-METL.BO",
}

def get_live_indices(market: str = "nse") -> List[Dict[str, Any]]:
    """
    Fetches live index data from Yahoo Finance with retries and caching.
    """
    market = market.lower()
    mapping = BSE_INDICES if market == "bse" else NSE_INDICES
    
    cache_key = f"live_indices_{market}"
    if cache_key in indices_cache:
        return indices_cache[cache_key]

    results = []
    for name, symbol in mapping.items():
        data = safe_fetch(symbol, name)
        if data:
            results.append(data)
            
    if results:
        indices_cache[cache_key] = results
        
    return results

def safe_fetch(symbol: str, name: str, retries: int = 2) -> Dict[str, Any]:
    """
    Fetch data for a single symbol with retries.
    """
    for attempt in range(retries + 1):
        try:
            stock = yf.Ticker(symbol)
            # Fetch last 2 days data to calculate change
            df = stock.history(period="2d")
            
            if df.empty or len(df) < 1:
                if attempt < retries:
                    time.sleep(0.5)
                    continue
                return None
            
            latest_close = df['Close'].iloc[-1]
            high = df['High'].iloc[-1]
            low = df['Low'].iloc[-1]
            
            if len(df) >= 2:
                prev_close = df['Close'].iloc[-2]
            else:
                # If only 1 day is returned, use open of current day as fallback for prev
                prev_close = df['Open'].iloc[-1]
                
            change = latest_close - prev_close
            percent = (change / prev_close) * 100 if prev_close != 0 else 0
            
            return {
                "name": name,
                "ltp": round(float(latest_close), 2),
                "change": round(float(change), 2),
                "percent": round(float(percent), 2),
                "high": round(float(high), 2),
                "low": round(float(low), 2)
            }
        except Exception as e:
            if attempt < retries:
                time.sleep(0.5)
                continue
            return None
    return None
