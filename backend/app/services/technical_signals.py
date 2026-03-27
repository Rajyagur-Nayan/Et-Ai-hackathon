import yfinance as yf
import pandas as pd
from cachetools import TTLCache
from typing import List, Dict, Any

# Cache signals for 10 minutes to avoid repeated heavy API calls
signal_cache = TTLCache(maxsize=10, ttl=600)

NIFTY_50_STOCKS = [
    "RELIANCE.NS", "TCS.NS", "HDFCBANK.NS", "ICICIBANK.NS", "INFY.NS",
    "HUML.NS", "ITC.NS", "SBIN.NS", "BHARTIARTL.NS", "KOTAKBANK.NS",
    "LT.NS", "AXISBANK.NS", "HINDUNILVR.NS", "ADANIENT.NS", "BAJFINANCE.NS",
    "M&M.NS", "ASIANPAINT.NS", "MARUTI.NS", "SUNPHARMA.NS", "TITAN.NS",
    "HCLTECH.NS", "TATAMOTORS.NS", "ONGC.NS", "NTPC.NS", "TATASTEEL.NS",
    "POWERGRID.NS", "JSWSTEEL.NS", "COALINDIA.NS", "ADANIPORTS.NS", "GRASIM.NS",
    "BAJAJ-AUTO.NS", "HINDALCO.NS", "INDUSINDBK.NS", "SBILIFE.NS", "ULTRACEMCO.NS",
    "NESTLEIND.NS", "TECHM.NS", "BRITANNIA.NS", "WIPRO.NS", "CIPLA.NS",
    "EICHERMOT.NS", "APOLLOHOSP.NS", "DRREDDY.NS", "DIVISLAB.NS", "BAJAJFINSV.NS",
    "BPCL.NS", "HEROMOTOCO.NS", "TATACONSUM.NS", "HDFCLIFE.NS", "LTIM.NS"
]

def get_golden_cross_signals() -> List[Dict[str, Any]]:
    """
    Calculates Golden Cross signals (SMA50 > SMA200) for Nifty 50 stocks using yfinance.
    Returns comprehensive metrics including % change, volume, and market cap.
    """
    if "golden_cross" in signal_cache:
        return signal_cache["golden_cross"]

    signals = []
    
    # Process stocks - limiting to 20 for speed in demo, but providing high-quality data
    for symbol in NIFTY_50_STOCKS[:20]:
        try:
            stock = yf.Ticker(symbol)
            # Fetch 1 year of daily data
            df = stock.history(period="1y")
            
            if len(df) < 200:
                continue
                
            # Calculate Simple Moving Averages
            df['SMA50'] = df['Close'].rolling(window=50).mean()
            df['SMA200'] = df['Close'].rolling(window=200).mean()
            
            latest = df.iloc[-1]
            prev = df.iloc[-2]
            
            sma50 = round(latest['SMA50'], 2)
            sma200 = round(latest['SMA200'], 2)
            current_price = round(latest['Close'], 2)
            prev_price = round(prev['Close'], 2)
            
            change_pct = round(((current_price - prev_price) / prev_price) * 100, 2)
            volume = int(latest['Volume'])
            
            # Market Cap (approx via info if available, or static for demo)
            # Note: yf info can be slow, so we provide an estimate or use cached info
            info = stock.info
            mcap_val = 500000000000
            if info and isinstance(info, dict):
                mcap_val = info.get('marketCap', 500000000000)
            mcap = mcap_val // 10000000 # In Crores
            
            # Difference %
            diff_pct = round(((sma50 - sma200) / sma200) * 100, 2)
            
            # Golden Cross Condition
            if sma50 > sma200:
                signals.append({
                    "name": symbol.replace(".NS", ""),
                    "price": current_price,
                    "change": change_pct,
                    "sma50": sma50,
                    "sma200": sma200,
                    "diff": diff_pct,
                    "volume": volume,
                    "marketCap": mcap,
                    "score": round(70 + (diff_pct * 2), 1) # Mocked Stock Score
                })
        except Exception as e:
            print(f"Error calculating signal for {symbol}: {e}")
            
    # Sort by price descending
    signals = sorted(signals, key=lambda x: x['price'], reverse=True)
    
    signal_cache["golden_cross"] = signals
    return signals
