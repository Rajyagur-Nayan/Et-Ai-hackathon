import json
import os
from app.services.ai_service import AIAgentManager

_catalog_cache = {}

def load_catalog(service_type: str) -> list:
    global _catalog_cache
    if service_type in _catalog_cache:
        return _catalog_cache[service_type]
        
    # Fetch live data via Gemini
    live_data = AIAgentManager.fetch_live_catalog_data(service_type)
    if live_data:
        _catalog_cache[service_type] = live_data
        return live_data
        
    return []

def calculate_fit_score(partner: dict, user_data: dict, service_type: str) -> int:
    score = 50 # Base score
    # Simple matching rules
    if service_type == "home_loan":
        if "salaried" in partner.get("best_for", []) and user_data.get("employment_type") == "salaried":
            score += 20
    elif service_type == "term_insurance":
        if "non_smoker" in partner.get("best_for", []) and user_data.get("smoker") == "no":
            score += 25
    return score

def get_partner_recommendations(service_type: str, user_data: dict) -> list:
    catalog = load_catalog(service_type)
    scored_partners = []
    
    for partner in catalog:
        score = calculate_fit_score(partner, user_data, service_type)
        
        rate = ""
        if service_type == "home_loan": rate = f"{partner.get('interest_rate_min')}% p.a."
        elif service_type == "term_insurance": rate = f"₹{partner.get('base_premium_30yr_nonsmoker_1cr')}/yr"
        elif service_type == "credit_card": rate = f"₹{partner.get('annual_fee')}/yr fee"
        
        scored_partners.append({
            "rank": 0,
            "provider": partner["provider"],
            "plan": partner["plan"],
            "rate_or_premium": rate,
            "fit_score": score,
            "reason": "Top pick based on your profile inputs.",
            "features": partner.get("features", []),
            "url": f"/api/v1/marketplace/redirect?partner_id={partner['id']}&url={partner['url']}",
            "cta": "Apply Now"
        })
    
    scored_partners.sort(key=lambda x: x["fit_score"], reverse=True)
    for i, p in enumerate(scored_partners[:3]):
        p["rank"] = i + 1
    
    return scored_partners[:3]
