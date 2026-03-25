from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.et_models import UserProfile
from pydantic import BaseModel
from typing import List, Dict, Any, Optional

router = APIRouter()

class ChatRequest(BaseModel):
    session_id: str
    message: str
    history: List[Dict[str, str]]

@router.post("/message")
async def chat_message(request: ChatRequest, db: Session = Depends(get_db)):
    from app.agents.welcome_agent import WelcomeAgent
    from app.services.product_mapper import map_products_to_profile, generate_onboarding_path
    
    # Feature 7: Returning User Memory & Feature 3: Extraction/Storage
    profile = db.query(UserProfile).filter(UserProfile.session_id == request.session_id).first()
    if not profile:
        profile = UserProfile(session_id=request.session_id)
        db.add(profile)
        db.commit()
        db.refresh(profile)

    messages = request.history + [{"role": "user", "content": request.message}]

    # Phase 2: Navigator Agent for Returning/Completed users
    if profile.profile_complete:
        from app.agents.navigator_agent import NavigatorAgent
        from app.services.financial_calc import calculate_financial_gaps
        
        result = NavigatorAgent.process_message(messages)
        if result.get("data"):
            gaps = calculate_financial_gaps(result["data"])
            profile.financial_gaps = gaps
            db.commit()
            
        return {
            "response": result.get("text", "Let's plan your finances!"),
            "profile_complete": True,
            "financial_data_extracted": bool(result.get("data")),
            "gaps": profile.financial_gaps
        }

    # Run welcome agent
    result = WelcomeAgent.process_message(messages)
    
    if result.get("profile"):
        # Profile extraction complete
        p_data = result["profile"]
        profile.user_type = p_data.get("user_type", profile.user_type)
        profile.income_bracket = p_data.get("income_bracket", profile.income_bracket)
        profile.primary_goal = p_data.get("primary_goal", profile.primary_goal)
        profile.risk_profile = p_data.get("risk_profile", profile.risk_profile)
        profile.language = p_data.get("language", profile.language)
        profile.profile_complete = True
        
        # Map ET Products & Onboarding Path
        profile.et_products_recommended = map_products_to_profile(p_data)
        profile.onboarding_path = generate_onboarding_path(p_data)
        
        db.commit()
        
    return {
        "response": result.get("text", ""),
        "profile_complete": profile.profile_complete,
        "onboarding": profile.onboarding_path if profile.profile_complete else None
    }
