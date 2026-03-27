from fastapi import APIRouter
from typing import Dict, Any, List
import random
from app.services.finance_service import get_market_summary, get_top_movers, get_detailed_indices
from app.services.news_service import get_personalized_news
from app.services.video_service import get_videos
from app.services.fii_dii_service import get_fii_dii_activity

router = APIRouter()

@router.get("/dashboard")
def get_markets_dashboard() -> Dict[str, Any]:
    """
    Returns the comprehensive payload required to render the ETMarkets Replica UI.
    Includes indices, intraday charts, market breadth, top gainers/losers, and news.
    """
    # 1. Top Indices Strip
    indices_data = get_market_summary()
    formatted_indices = []
    # Mix live data with ET Indian indices mock data
    index_names = ["Nifty 50", "BSE Sensex", "Nifty Bank", "Nifty IT", "Nifty Midcap"]
    base_vals = [23114.50, 74532.96, 53427.05, 29199.60, 15572.60]
    
    for i, name in enumerate(index_names):
        # Generate some slight live flutter based on base values
        flutter = base_vals[i] * (random.uniform(-0.01, 0.01))
        price = base_vals[i] + flutter
        change = flutter
        percent = (change / base_vals[i]) * 100
        formatted_indices.append({
            "name": name,
            "price": f"{price:,.2f}",
            "change": f"{change:+.2f}",
            "percent": f"({percent:+.2f}%)",
            "up": change >= 0
        })

    # 2. Intraday Area Chart (Mocking a trading day's curve)
    current = 23000
    intraday_chart = []
    for hour in range(9, 16):
        for minute in ["00", "15", "30", "45"]:
            if hour == 15 and minute > "30": break
            current += random.uniform(-15, 18)
            intraday_chart.append({
                "time": f"{hour:02d}:{minute}",
                "value": current
            })

    # 3. Market Breadth (Advance / Decline)
    advance_decline = {
        "advances": 35,
        "declines": 15,
        "unchanged": 0
    }

    # 4. FII / DII Activity
    fii_dii = {
        "fii": -5518.39,
        "dii": 5706.23
    }

    # 5. Top Movers (Gainers/Losers Table)
    movers = get_top_movers()
    
    # 6. Sidebar News
    news = get_personalized_news(profile_hash="market_overview", user_type="investor")

    return {
        "indices": formatted_indices,
        "intraday_chart": intraday_chart,
        "advance_decline": advance_decline,
        "fii_dii": fii_dii,
        "gainers": movers.get("top_gainers", []),
        "losers": movers.get("top_losers", []),
        "news": news
    }

@router.get("/stocks")
def get_markets_stocks(type: str = "gainers") -> Dict[str, Any]:
    """Returns a comprehensive list of stocks filtered by type."""
    movers = get_top_movers()
    if type == "losers":
        stocks = movers.get("top_losers", [])
    else:
        stocks = movers.get("top_gainers", [])
    
    return {"stocks": stocks, "type": type}

@router.get("/indices")
def get_markets_indices() -> List[Dict[str, Any]]:
    """Returns detailed NSE/BSE indices data with live intraday points."""
    return get_detailed_indices()

@router.get("/sectors")
async def get_sectors():
    """Returns live sectoral performance data aggregated from yfinance."""
    from app.services.sector_data import get_sector_performance
    return get_sector_performance()

@router.get("/sectors/{sector_name}/constituents")
async def get_sector_constituents_data(sector_name: str):
    """Returns the list of stocks in a specific sector with basic price and return info."""
    from app.services.sector_data import get_sector_constituents
    return get_sector_constituents(sector_name)

@router.get("/indices")
async def get_indices(market: str = "nse"):
    """Returns live performance data for major NSE/BSE indices using yfinance."""
    from app.services.indices_data import get_indices_performance
    return get_indices_performance(market)

@router.get("/market/indices")
async def get_clean_market_indices():
    """Returns stable market index data with retries and caching."""
    from app.services.market_indices import get_market_indices_data
    return get_market_indices_data()

@router.get("/stocks/{symbol}")
def get_stock_detail(symbol: str) -> Dict[str, Any]:
    """Returns deep details for a specific stock including history and news."""
    # Mocking detailed stock data for the hackathon demo
    return {
        "symbol": symbol,
        "name": symbol.replace(".NS", "").replace(".BO", "").replace("_", " "),
        "price": round(random.uniform(100, 5000), 2),
        "change": round(random.uniform(-50, 50), 2),
        "change_percent": round(random.uniform(-5, 5), 2),
        "market_cap": "1.2T",
        "pe_ratio": 24.5,
        "dividend_yield": "1.2%",
        "history": [
            {"date": "2026-03-10", "price": 2450},
            {"date": "2026-03-11", "price": 2480},
            {"date": "2026-03-12", "price": 2465},
            {"date": "2026-03-13", "price": 2490},
            {"date": "2026-03-14", "price": 2510},
        ],
    }

@router.get("/fii-dii")
def get_fii_dii_data() -> List[Dict[str, Any]]:
    """Returns detailed FII and DII activity data from NSE/yfinance."""
    return get_fii_dii_activity()

@router.get("/earnings")
def get_earnings_hub() -> Dict[str, Any]:
    """Returns quarterly results and upcoming earnings calendar."""
    return {
        "recent_results": [
            {"company": "Reliance Ind", "date": "Mar 22", "eps_est": 24.5, "eps_actual": 26.1, "status": "Beat"},
            {"company": "TCS", "date": "Mar 20", "eps_est": 52.1, "eps_actual": 50.8, "status": "Miss"},
            {"company": "HDFC Bank", "date": "Mar 18", "eps_est": 18.2, "eps_actual": 18.5, "status": "Beat"},
        ],
        "upcoming": [
            {"company": "Infosys", "date": "Mar 25", "time": "After Market"},
            {"company": "Wipro", "date": "Mar 26", "time": "During Market"},
        ]
    }

@router.get("/corporate-actions")
def get_corp_actions() -> Dict[str, Any]:
    """Returns upcoming dividends, splits, and bonus issues."""
    return {
        "dividends": [
            {"company": "TCS", "amount": "₹12.00", "ex_date": "Mar 28"},
            {"company": "Infosys", "amount": "₹8.50", "ex_date": "Mar 30"},
        ],
        "splits": [
            {"company": "Olectra Greente", "ratio": "1:10", "ex_date": "Apr 05"},
        ],
        "bonus": [
            {"company": "Reliance Ind", "ratio": "1:1", "ex_date": "Apr 12"},
        ]
    }

@router.get("/announcements")
def get_market_announcements() -> Dict[str, Any]:
    """Returns latest exchange filings and company announcements."""
    return {
        "latest": [
            {"company": "Zomato", "title": "Acquisition of Blinkit completion update", "time": "15:45"},
            {"company": "Adani Ent", "title": "Change in Directorate update", "time": "14:20"},]
    }

@router.get("/live-stream")
def get_live_stream_data() -> Dict[str, Any]:
    """Returns metadata for the live market stream."""
    return {
        "stream_url": "https://www.youtube.com/embed/dQw4w9WgXcQ", # Placeholder for hackathon
        "title": "Closing Bell: Market Wrap-up with ET Quants",
        "viewers": 12543,
        "chat_messages": [
            {"user": "MarketBull", "message": "Nifty looking strong for tomorrow!"},
            {"user": "TradePro", "message": "Reliance support at 2450 is holding well."},
            {"user": "ValueHunter", "message": "Check out the volume spike in HDFC Bank."},
        ]
    }

@router.get("/ai-mode")
def get_ai_mode_data() -> Dict[str, Any]:
    """Returns AI research and portfolio insights."""
    return {
        "status": "Scanning Markets...",
        "insights": [
            {"type": "Opportunity", "title": "Mean Reversion in IT Sector", "probability": 88, "action": "Accumulate"},
            {"type": "Risk", "title": "Over-leveraged positions in Midcap Steel", "probability": 65, "action": "Trim"},
            {"type": "Neutral", "title": "BSE Sensex consolidation phase", "probability": 92, "action": "Wait"},
        ],
    }

@router.get("/masterclass/{slug}")
def get_masterclass_lesson(slug: str) -> Dict[str, Any]:
    """Returns a specific masterclass lesson based on the slug."""
    # Mapping slugs to titles
    titles = {
        "sectoral-rotation": "Sectoral Rotation: Timing the Cycle",
        "earnings-decoded": "Earnings Decoded: Beyond the Headline",
        "price-vs-value": "Price VS Value: Finding Intrinsic Worth",
        "technical-analysis": "Technical Analysis Masterclass",
        "value-investing": "Value Investing in India",
    }
    return {
        "slug": slug,
        "title": titles.get(slug, slug.replace("-", " ").title()),
        "video_url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "duration": "1 Hr 15 Mins",
        "instructor": "ET Quants Division",
        "summary": "This specialized lesson covers the advanced mechanics of " + slug.replace("-", " ") + " for high-net-worth investors.",
        "curriculum": [
            "Introduction to " + slug.replace("-", " ").title(),
            "Core Framework and Quantitative Models",
            "Real-world Case Studies (NSE/BSE)",
            "Risk Management & Execution",
        ]
    }

@router.get("/watchlist")
def get_user_watchlist() -> Dict[str, Any]:
    """Returns the user's saved stocks."""
    return {
        "stocks": [
            {"ticker": "RELIANCE.NS", "price": 2450.50, "change": "+1.2%", "status": "Bullish"},
            {"ticker": "TCS.NS", "price": 3890.15, "change": "-0.4%", "status": "Consolidating"},
            {"ticker": "INFY.NS", "price": 1450.00, "change": "+2.1%", "status": "Bullish"},
        ]
    }

@router.get("/stock-recos")
def get_stock_recommendations() -> Dict[str, Any]:
    """Returns expert and AI stock recommendations."""
    return {
        "recos": [
            {"company": "Axis Bank", "rating": "Strong Buy", "target": 1250, "stop_loss": 980, "upside": "18%"},
            {"company": "Titan", "rating": "Buy", "target": 4200, "stop_loss": 3650, "upside": "12%"},
            {"company": "JSW Steel", "rating": "Hold", "target": 880, "stop_loss": 810, "upside": "4%"},
        ]
    }

@router.get("/screeners")
def get_market_screeners() -> Dict[str, Any]:
    """Returns list of active market screeners."""
    return {
        "screeners": [
            {"name": "Volume Shockers", "count": 12, "description": "Stocks with >3x average daily volume."},
            {"name": "52W High Breakouts", "count": 8, "description": "Trading within 1% of yearly high."},
            {"name": "RSI Oversold (Bullish)", "count": 15, "description": "RSI < 30 with bullish divergence."},
        ]
    }

@router.get("/videos/{category}")
def get_category_videos(category: str):
    """Returns dynamic videos for a specific category."""
    videos = get_videos(category)
    return {"category": category, "videos": videos}

@router.get("/learning/videos")
def get_learning_videos() -> Dict[str, Any]:
    """Returns curated YouTube videos categorized by financial topics."""
    categories = ["IPO", "SIP", "Trading", "Investment"]
    dynamic_categories = []
    
    for cat in categories:
        videos = get_videos(cat)
        # Format for the frontend: thumbnail -> image, videoId -> id
        formatted_videos = [
            {
                "title": v["title"],
                "id": v["videoId"],
                "duration": v["duration"],
                "image": v["thumbnail"]
            } for v in videos[:4]
        ]
        dynamic_categories.append({
            "name": cat,
            "videos": formatted_videos
        })
    
    # Featured video from the first category if available
    featured = None
    if dynamic_categories and dynamic_categories[0]["videos"]:
        v = dynamic_categories[0]["videos"][0]
        featured = {
            "title": v["title"],
            "id": v["id"],
            "category": dynamic_categories[0]["name"],
            "duration": v["duration"],
            "image": v["image"]
        }

    return {
        "featured": featured or {
            "title": "Nifty at 23,000: Strategy for 2026",
            "id": "dQw4w9WgXcQ",
            "category": "Market Outlook",
            "duration": "12:45",
            "image": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200"
        },
        "categories": dynamic_categories
    }

@router.get("/technical/golden-cross")
def get_golden_cross_data():
    """Returns stocks with a Golden Cross technical signal."""
    from app.services.technical_signals import get_golden_cross_signals
    signals = get_golden_cross_signals()
    return {"signal": "Golden Cross", "count": len(signals), "stocks": signals}

@router.get("/news/{category}")
def get_market_news(category: str):
    """Returns dynamic news for a specific category using Google News RSS."""
    from app.services.news_service import get_news
    news = get_news(category)
    return {"category": category, "news": news}
