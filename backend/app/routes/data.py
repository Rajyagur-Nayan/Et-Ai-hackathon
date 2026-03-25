from fastapi import APIRouter
from app.services.stock_service import get_market_overview, get_stock_details
from app.services.news_service import get_personalized_news
from app.services.ipo_service import get_ipo_data
from app.services.mf_service import get_mf_details, search_funds
from typing import Optional
from pydantic import BaseModel

router = APIRouter()

class NewsRequest(BaseModel):
    profile: Optional[dict] = None

@router.get("/market-overview")
def market_overview():
    return get_market_overview()

@router.get("/stock/{symbol}")
def stock_details(symbol: str):
    return get_stock_details(symbol)

@router.post("/news")
def personalized_news(req: NewsRequest):
    user_type = req.profile.get("user_type", "investor") if req.profile else "investor"
    return {"articles": get_personalized_news(profile_hash=user_type, user_type=user_type)}

@router.get("/ipos")
def upcoming_ipos():
    return {"ipos": get_ipo_data().get("upcoming", [])}

@router.get("/mf/{scheme_code}")
def mf_details(scheme_code: str):
    return get_mf_details(scheme_code)

@router.get("/mf/search")
def mf_search(q: str):
    return {"results": search_funds(q)}

@router.get("/ipo/dashboard")
def ipo_dashboard():
    return get_ipo_data()

@router.get("/news/hub")
def news_hub():
    from app.services.news_service import get_latest_news
    return {"articles": get_latest_news("business OR markets OR startups")}

@router.get("/wealth/dashboard")
def wealth_dashboard():
    # Provide a curated payload of Wealth/SIP products to power the /wealth UI
    return {
        "mutual_funds": [
            {"id": "mf1", "name": "Quant Small Cap Fund", "category": "Equity", "risk": "Very High", "cagr_3y": "32.4%", "nav": "₹156.40", "fund_size": "₹8,000 Cr", "expense_ratio": "0.62%"},
            {"id": "mf2", "name": "Parag Parikh Flexi Cap", "category": "Equity", "risk": "High", "cagr_3y": "24.1%", "nav": "₹75.10", "fund_size": "₹45,000 Cr", "expense_ratio": "0.75%"},
            {"id": "mf3", "name": "SBI Multi Asset Allocation", "category": "Hybrid", "risk": "Moderate", "cagr_3y": "18.5%", "nav": "₹42.30", "fund_size": "₹5,200 Cr", "expense_ratio": "0.45%"}
        ],
        "sips": [
            {"id": "sip1", "title": "Wealth Builder", "type": "Aggressive", "allocation": "100% Equity", "min_amount": "₹1000/mo"},
            {"id": "sip2", "title": "Index Follower", "type": "Passive", "allocation": "Nifty 50 Tracker", "min_amount": "₹500/mo"},
            {"id": "sip3", "title": "Tax Saver", "type": "ELSS", "allocation": "80% Equity | 3 Year Lock-in", "min_amount": "₹500/mo"}
        ]
    }
