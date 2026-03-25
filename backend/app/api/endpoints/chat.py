from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.profile import Profile
from app.models.activity import ActivityLog
from app.services.ai_service import AIAgentManager
from app.services.finance_service import get_stock_quote

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    extract_profile: bool = False

@router.post("/message")
def chat(request: ChatRequest, current_user: User = Depends(get_current_active_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    
    user_data = {
        "risk_level": profile.risk_level,
        "goals": profile.goals,
        "interests": profile.interests
    }
    
    log = ActivityLog(user_id=current_user.id, action_type="chat_message", action_details={"msg": request.message})
    db.add(log)
    db.commit()

    # RAG rough implementation: If asking about stock, fetch stock quote
    stock_context = {}
    words = request.message.upper().split()
    # Mock ticker detection: if words like AAPL, TSLA are in the message
    for w in words:
        if len(w) <= 4 and w.isalpha():
            # A very crude stock symbol detector for demo
            if w in ["AAPL", "TSLA", "MSFT", "GOOG", "AMZN", "META"]:
                q = get_stock_quote(w)
                if not "error" in q:
                    stock_context[w] = q

    response = AIAgentManager.answer_finance_question(request.message, user_data, stock_context)
    
    updates = {}
    if request.extract_profile:
        # Try to dynamically parse new info about the user
        updates = AIAgentManager.extract_profile_updates(request.message)
        if updates and isinstance(updates, dict):
            for k, v in updates.items():
                if hasattr(profile, k) and v:
                    setattr(profile, k, v)
            db.commit()

    return {
        "response": response,
        "profile_updated": bool(updates),
        "updates": updates
    }
