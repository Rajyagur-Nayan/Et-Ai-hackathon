from groq import Groq
from app.core.config import settings

if settings.GROQ_API_KEY:
    client = Groq(api_key=settings.GROQ_API_KEY)
else:
    client = None

OFFER_THRESHOLDS = {
    "mutual_funds": 10,
    "et_prime": 8,
    "tax_saving": 10,
    "home_loan": 10,
    "insurance": 8,
    "ipo": 8,
    "masterclass": 8
}

OFFER_PRODUCTS = {
    "mutual_funds": {"product": "ET Markets", "url": "/markets/mutual-funds", "cta": "Start tracking free →"},
    "et_prime": {"product": "ET Prime", "url": "/prime", "cta": "Try 14 days free →"},
    "tax_saving": {"product": "ET Tax Guide", "url": "/wealth/tax", "cta": "Calculate savings →"},
    "home_loan": {"product": "ET Loan Compare", "url": "/loans", "cta": "Compare rates →"},
    "insurance": {"product": "ET Insurance", "url": "/insurance", "cta": "Get best quote →"},
    "ipo": {"product": "ET Markets IPO", "url": "/markets/ipo", "cta": "View IPO calendar →"},
    "masterclass": {"product": "ET Masterclass", "url": "/masterclass", "cta": "Start learning →"}
}

def check_and_trigger_offer(session_id: str, db, r) -> dict | None:
    # 1. Anti-spam: max 1 offer per session
    session_offers = r.get(f"offers_shown:{session_id}")
    if session_offers and int(session_offers) >= 1:
        return None
        
    # 2. Total events min 3
    total_events = r.get(f"total_events:{session_id}")
    if not total_events or int(total_events) < 3:
        return None
        
    # 3. Check thresholds
    triggered_category = None
    for category, threshold in OFFER_THRESHOLDS.items():
        score = r.get(f"signals:{session_id}:{category}")
        if score and int(score) >= threshold:
            triggered_category = category
            break
            
    if not triggered_category:
        return None
        
    # 4. Generate Offer
    from app.models.et_models import UserProfile
    profile = db.query(UserProfile).filter(UserProfile.session_id == session_id).first()
    p_data = profile.__dict__ if profile else {}
    
    PROMPT = f"""
    Generate a personalized offer message for an ET user.
    User profile: {p_data.get('user_type', 'reader')} looking for {p_data.get('primary_goal', 'insights')}
    Detected intent: {triggered_category}
    Rules: Max 2 lines, max 25 words, mention specific benefit explicitly based on profile. Tone: friendly helper.
    """
    try:
        if client:
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "user", "content": PROMPT}],
                temperature=0.7,
            )
            msg = response.choices[0].message.content.strip()
        else:
            msg = f"We noticed your interest in {triggered_category.replace('_', ' ')}. Check out our dedicated tools to accelerate your journey!"
    except:
        msg = f"We noticed your interest in {triggered_category.replace('_', ' ')}. Check out our dedicated tools to accelerate your journey!"
        
    # Increment offers shown to block future ones
    r.incr(f"offers_shown:{session_id}")
    
    # Save the offer in DB
    from app.models.et_models import OfferHistory
    new_offer = OfferHistory(
        session_id=session_id,
        offer_type=triggered_category,
        offer_message=msg,
        status="shown"
    )
    db.add(new_offer)
    db.commit()
    
    return {
        "id": str(new_offer.id),
        "message": msg,
        "product": OFFER_PRODUCTS.get(triggered_category, {}),
        "category": triggered_category
    }
