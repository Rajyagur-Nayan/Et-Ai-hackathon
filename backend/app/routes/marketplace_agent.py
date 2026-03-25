from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ai.marketplace_agent import marketplace_agent

router = APIRouter()

class MarketplaceRequest(BaseModel):
    age: int
    income: float
    goal: str
    risk: str
    employment: str

@router.post("/analyze")
async def analyze_marketplace(request: MarketplaceRequest):
    try:
        user_profile = request.dict()
        result = marketplace_agent.analyze_marketplace(user_profile)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
