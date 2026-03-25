from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ai.offer_agent import generate_offers

router = APIRouter()

class UserProfile(BaseModel):
    age: int
    profession: str
    income: int
    goal: str
    risk: str

class UserActivity(BaseModel):
    visited_pages: list
    clicked_items: list
    time_spent: str

class MarketData(BaseModel):
    trend: str
    top_sector: str

class OfferRequest(BaseModel):
    user_profile: UserProfile
    user_activity: UserActivity
    market_data: MarketData

@router.post("/offers")
async def get_personalized_offers(data: OfferRequest):
    """
    Generate personalized offers based on multifaceted user data.
    """
    try:
        offers = generate_offers(
            data.user_profile.dict(),
            data.user_activity.dict(),
            data.market_data.dict()
        )
        return offers
    except Exception as e:
        print(f"Offer route error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate offers.")
