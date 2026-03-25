from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ai.market_agent import market_agent

router = APIRouter()

class MarketQuery(BaseModel):
    query: str

@router.post("/analyze")
async def analyze_market(data: MarketQuery):
    """
    Endpoint for Market AI Agent analysis.
    """
    try:
        result = market_agent(data.query)
        return result
    except Exception as e:
        print(f"Market route error: {e}")
        raise HTTPException(status_code=500, detail="Internal analysis failed.")
