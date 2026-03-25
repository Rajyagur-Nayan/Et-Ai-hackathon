from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.et_models import UserProfile, OfferHistory, SignalEvent

router = APIRouter()

@router.get("/metrics")
def get_admin_metrics(db: Session = Depends(get_db)):
    # Total Users Profiled
    total_users = db.query(func.count(UserProfile.id)).scalar() or 0
    profiles_complete = db.query(func.count(UserProfile.id)).filter(UserProfile.profile_complete == True).scalar() or 0
    
    # User types breakdown
    user_types = db.query(UserProfile.user_type, func.count(UserProfile.id)).group_by(UserProfile.user_type).all()
    user_type_breakdown = {ut[0] or 'unknown': ut[1] for ut in user_types}
    
    # Products recommended distribution
    all_profiles = db.query(UserProfile).filter(UserProfile.profile_complete == True).all()
    total_recs = 0
    product_counts = {}
    for p in all_profiles:
        if p.et_products_recommended:
            for rec in p.et_products_recommended:
                total_recs += 1
                p_name = rec.get("product", "Unknown")
                product_counts[p_name] = product_counts.get(p_name, 0) + 1
                
    avg_recs = (total_recs / profiles_complete) if profiles_complete > 0 else 0
    
    # Offer actions
    total_offers = db.query(func.count(OfferHistory.id)).scalar() or 0
    total_clicked = db.query(func.count(OfferHistory.id)).filter(OfferHistory.status == "clicked").scalar() or 0
    click_rate = (total_clicked / total_offers * 100) if total_offers > 0 else 0
    
    # Estimated Revenue Impact Model (from prompt logic)
    estimated_revenue = profiles_complete * 0.05 * 999
    
    return {
        "total_users": total_users,
        "profiles_complete": profiles_complete,
        "avg_products_recommended": round(avg_recs, 1),
        "total_offers_shown": total_offers,
        "offer_click_rate": round(click_rate, 1),
        "user_type_breakdown": [{"name": k.title(), "value": v} for k,v in user_type_breakdown.items()],
        "product_recommendations": [{"name": k, "value": v} for k,v in product_counts.items()],
        "estimated_revenue_impact": round(estimated_revenue)
    }
