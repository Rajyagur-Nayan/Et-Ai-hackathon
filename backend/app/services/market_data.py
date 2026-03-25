import yfinance as yf
import requests
import os
from dotenv import load_dotenv
import pandas as pd

load_dotenv()

NEWS_API_KEY = os.getenv("NEWS_API_KEY")

def get_stock_data(symbol: str):
    """
    Fetch current price, prev close, change, and volume.
    """
    try:
        ticker = yf.Ticker(symbol)
        info = ticker.fast_info
        
        # Alternative for fast_info if it lacks some data
        hist = ticker.history(period="1d")
        if hist.empty:
            return None
            
        current_price = hist['Close'].iloc[-1]
        prev_close = ticker.info.get('previousClose', current_price)
        change = current_price - prev_close
        pct_change = (change / prev_close) * 100 if prev_close != 0 else 0
        
        return {
            "symbol": symbol,
            "current_price": round(current_price, 2),
            "previous_close": round(prev_close, 2),
            "change": round(change, 2),
            "percent_change": round(pct_change, 2),
            "volume": info.get('last_volume', 0),
            "currency": ticker.info.get('currency', 'INR')
        }
    except Exception as e:
        print(f"Error fetching stock data for {symbol}: {e}")
        return None

def get_returns(symbol: str, period: str = "6mo"):
    """
    Fetch historical returns data.
    """
    try:
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period=period)
        if hist.empty:
            return None
            
        # Resample to monthly or just return the series summary
        returns = {
            "start_price": round(hist['Close'].iloc[0], 2),
            "end_price": round(hist['Close'].iloc[-1], 2),
            "high": round(hist['High'].max(), 2),
            "low": round(hist['Low'].min(), 2),
            "total_return_pct": round(((hist['Close'].iloc[-1] - hist['Close'].iloc[0]) / hist['Close'].iloc[0]) * 100, 2)
        }
        return returns
    except Exception as e:
        print(f"Error fetching returns for {symbol}: {e}")
        return None

def get_market_summary():
    """
    Fetch general market (Nifty 50) snapshot.
    """
    try:
        nifty = yf.Ticker("^NSEI")
        hist = nifty.history(period="1d")
        if hist.empty:
            return "Market status unavailable."
            
        curr = hist['Close'].iloc[-1]
        prev = nifty.info.get('previousClose', curr)
        pct = ((curr - prev) / prev) * 100 if prev != 0 else 0
        
        return {
            "index": "NIFTY 50",
            "value": round(curr, 2),
            "percent_change": round(pct, 2),
            "status": "Bullish" if pct > 0 else "Bearish"
        }
    except Exception as e:
        print(f"Error fetching market summary: {e}")
        return "Market summary unavailable."

def get_stock_news(query: str = "stock market"):
    """
    Fetch top 5 business/stock news headlines.
    """
    if not NEWS_API_KEY:
        return ["News API Key missing."]
        
    try:
        url = f"https://newsapi.org/v2/top-headlines?q={query}&category=business&language=en&pageSize=5&apiKey={NEWS_API_KEY}"
        response = requests.get(url)
        data = response.json()
        
        if data.get("status") == "ok":
            articles = data.get("articles", [])
            return [a.get("title") for a in articles][:5]
        return ["No news found."]
    except Exception as e:
        print(f"Error fetching news: {e}")
        return ["News fetch error."]
