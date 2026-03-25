import yfinance as yf

NIFTY50_SYMBOLS = [
    "RELIANCE.NS", "TCS.NS", "HDFCBANK.NS", "INFY.NS", "ICICIBANK.NS",
    "HINDUNILVR.NS", "ITC.NS", "SBIN.NS", "BHARTIARTL.NS", "KOTAKBANK.NS",
    "LT.NS", "AXISBANK.NS", "BAJFINANCE.NS", "ASIANPAINT.NS", "MARUTI.NS"
]

def get_market_overview() -> dict:
    try:
        nifty = yf.Ticker("^NSEI")
        sensex = yf.Ticker("^BSESN")
        
        n_hist = nifty.history(period="2d")
        s_hist = sensex.history(period="2d")
        
        n_price = n_hist['Close'].iloc[-1] if not n_hist.empty else 0
        n_prev = n_hist['Close'].iloc[-2] if len(n_hist) > 1 else n_price
        n_change = n_price - n_prev
        n_pct = (n_change / n_prev * 100) if n_prev else 0
        
        s_price = s_hist['Close'].iloc[-1] if not s_hist.empty else 0
        s_prev = s_hist['Close'].iloc[-2] if len(s_hist) > 1 else s_price
        s_change = s_price - s_prev
        s_pct = (s_change / s_prev * 100) if s_prev else 0

        return {
            "nifty50": {
                "value": round(n_price),
                "change": round(n_change, 2),
                "change_percent": round(n_pct, 2)
            },
            "sensex": {
                "value": round(s_price),
                "change": round(s_change, 2),
                "change_percent": round(s_pct, 2)
            }
        }
    except Exception as e:
        print("Market overview error:", e)
        return {}

def get_stock_details(symbol: str) -> dict:
    try:
        ticker = yf.Ticker(f"{symbol}.NS")
        info = ticker.info
        history = ticker.history(period="1mo")
        return {
            "name": info.get("longName", symbol),
            "symbol": symbol,
            "current_price": info.get("currentPrice", 0),
            "change_percent": round((info.get("currentPrice", 0) - info.get("previousClose", 0)) / (info.get("previousClose", 1) or 1) * 100, 2),
            "market_cap": info.get("marketCap", 0),
            "pe_ratio": info.get("trailingPE", 0),
            "52w_high": info.get("fiftyTwoWeekHigh", 0),
            "52w_low": info.get("fiftyTwoWeekLow", 0),
            "sector": info.get("sector", "Unknown"),
            "price_history": history["Close"].tolist()[-30:] if not history.empty else []
        }
    except Exception as e:
        print(f"Stock detail error for {symbol}:", e)
        return {}
