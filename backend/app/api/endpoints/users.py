from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.profile import Profile
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter()

class ProfileUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    income_range: Optional[str] = None
    profession: Optional[str] = None
    interests: Optional[List[str]] = None
    goals: Optional[List[str]] = None
    risk_level: Optional[str] = None

@router.get("/me")
def read_current_user(current_user: User = Depends(get_current_active_user)):
    return {"user": {"email": current_user.email, "id": current_user.id}}

@router.get("/profile")
def read_profile(current_user: User = Depends(get_current_active_user), db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    return profile

@router.put("/profile")
def update_profile(
    profile_in: ProfileUpdate, 
    current_user: User = Depends(get_current_active_user), 
    db: Session = Depends(get_db)
):
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    update_data = profile_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(profile, key, value)
    db.commit()
    db.refresh(profile)
    return profile
