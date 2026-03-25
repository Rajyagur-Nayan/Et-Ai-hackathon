from fastapi import APIRouter, Depends, BackgroundTasks
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.et_models import SignalEvent, OfferHistory
from app.agents.crosssell_agent import check_and_trigger_offer
import redis

# Use a direct local redis or fallback connection
try:
    r = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
except:
    r = None

router = APIRouter()

SIGNAL_SCORES = {
    "read_mf_article": {"category": "mutual_funds", "score": 2},
    "read_stock_article": {"category": "stocks", "score": 2},
    "read_tax_article": {"category": "tax_saving", "score": 3},
    "read_insurance_article": {"category": "insurance", "score": 2},
    "read_loan_article": {"category": "home_loan", "score": 3},
    "read_ipo_article": {"category": "ipo", "score": 2},
    "used_sip_calculator": {"category": "mutual_funds", "score": 5},
    "used_tax_calculator": {"category": "tax_saving", "score": 6},
    "used_emi_calculator": {"category": "home_loan", "score": 6},
    "used_insurance_calculator": {"category": "insurance", "score": 5},
    "searched_mutual_funds": {"category": "mutual_funds", "score": 4},
    "searched_home_loan": {"category": "home_loan", "score": 5},
    "searched_ipo": {"category": "ipo", "score": 4},
    "viewed_et_prime_paywall": {"category": "et_prime", "score": 8},
    "watched_masterclass_preview": {"category": "masterclass", "score": 6},
}

class SignalRequest(BaseModel):
    session_id: str
    event_type: str
    trigger_point: str = "mid_content"

@router.post("/track")
def track_signal(req: SignalRequest, db: Session = Depends(get_db)):
    # 1. Find mapping
    mapping = SIGNAL_SCORES.get(req.event_type)
    if not mapping:
        return {"status": "ignored", "reason": "unknown_event"}
        
    category = mapping["category"]
    score = mapping["score"]
    
    # 2. Add to postgres for analytics
    event = SignalEvent(
        session_id=req.session_id,
        event_type=req.event_type,
        intent_category=category,
        score_added=score
    )
    db.add(event)
    db.commit()
    
    # 3. Add to redis for fast counting
    if r:
        try:
            r.incrby(f"signals:{req.session_id}:{category}", score)
            r.incr(f"total_events:{req.session_id}")
            
            # Feature 18: Anti-Spam Timing (Only trigger at natural pause points)
            if req.trigger_point in ["article_end", "calculator_result", "page_scroll_80"]:
                offer = check_and_trigger_offer(req.session_id, db, r)
                if offer:
                    return {"status": "offer_triggered", "offer": offer}
        except:
            pass # Ignore redis fails if not running locally
            
    return {"status": "tracked"}

class OfferAction(BaseModel):
    offer_id: str
    action: str # clicked, dismissed

@router.post("/action")
def track_offer_action(req: OfferAction, db: Session = Depends(get_db)):
    offer = db.query(OfferHistory).filter(OfferHistory.id == req.offer_id).first()
    if offer:
        offer.status = req.action
        db.commit()
    return {"status": "updated"}
