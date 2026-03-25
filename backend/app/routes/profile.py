from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.et_models import UserProfile

router = APIRouter()

@router.get("/{session_id}")
def get_user_profile(session_id: str, db: Session = Depends(get_db)):
    profile = db.query(UserProfile).filter(UserProfile.session_id == session_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
        
    return {
        "id": profile.id,
        "session_id": profile.session_id,
        "user_type": profile.user_type,
        "income_bracket": profile.income_bracket,
        "primary_goal": profile.primary_goal,
        "risk_profile": profile.risk_profile,
        "language": profile.language,
        "profile_complete": profile.profile_complete,
        "et_products_recommended": profile.et_products_recommended,
        "onboarding_path": profile.onboarding_path
    }

@router.post("/save")
def save_profile(data: dict, db: Session = Depends(get_db)):
    # Standard CRUD extraction from UI directly if necessary
    session_id = data.get("session_id")
    if not session_id:
        raise HTTPException(400, "session_id required")
        
    profile = db.query(UserProfile).filter(UserProfile.session_id == session_id).first()
    if not profile:
        profile = UserProfile(session_id=session_id)
        db.add(profile)
        
    for k, v in data.items():
        if hasattr(profile, k) and k != "id":
            setattr(profile, k, v)
            
    db.commit()
    db.refresh(profile)
    return {"status": "success", "profile_complete": profile.profile_complete}
