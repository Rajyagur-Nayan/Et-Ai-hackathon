ET_PRODUCTS = {
    "ET_Prime": {
        "name": "ET Prime",
        "description": "In-depth business news, exclusive stories, expert analysis",
        "url": "/prime",
        "price": "₹999/year",
        "best_for": ["business_owner", "high_income", "reader"]
    },
    "ET_Markets": {
        "name": "ET Markets",
        "description": "Real-time stocks, MF tracker, portfolio management",
        "url": "/markets",
        "price": "Free",
        "best_for": ["investor", "trader"]
    },
    "ET_Masterclass": {
        "name": "ET Masterclass",
        "description": "Financial literacy courses by top experts",
        "url": "/masterclass",
        "price": "Free",
        "best_for": ["student", "beginner"]
    },
    "ET_Wealth_Summit": {
        "name": "ET Wealth Summit",
        "description": "Annual wealth management conference",
        "url": "/wealth-summit",
        "price": "₹5000/ticket",
        "best_for": ["50L+", "business_owner"]
    },
    "ET_Insurance": {
        "name": "ET Insurance Compare",
        "description": "Compare term, health, vehicle insurance from top insurers",
        "url": "/insurance",
        "price": "Free comparison",
        "best_for": ["conservative"]
    },
    "ET_Loans": {
        "name": "ET Loan Compare",
        "description": "Compare home, personal, vehicle loans from 20+ banks",
        "url": "/loans",
        "price": "Free comparison",
        "best_for": ["home_loan"]
    }
}

def map_products_to_profile(profile: dict) -> list:
    recommended = []
    
    user_type = profile.get("user_type", "")
    income = profile.get("income_bracket", "")
    goal = profile.get("primary_goal", "")
    risk = profile.get("risk_profile", "moderate")
    
    # Simple scoring mapper
    for key, product in ET_PRODUCTS.items():
        score = 0
        if user_type in product["best_for"]:
            score += 2
        if income in product["best_for"]:
            score += 2
        if goal in product["best_for"] or risk in product["best_for"]:
            score += 2
        
        # General fallbacks
        if key == "ET_Markets" and user_type in ["investor", "student"]:
            score += 1
        if key == "ET_Prime" and user_type in ["reader", "business_owner"]:
            score += 1
            
        if score > 0:
            recommended.append({
                "product": product["name"], 
                "url": product["url"],
                "reason": product["description"],
                "cta": "Explore Now",
                "score": score
            })
            
    # Sort and return top 3
    recommended.sort(key=lambda x: x["score"], reverse=True)
    return recommended[:3]

def generate_onboarding_path(profile: dict) -> list:
    user_type = profile.get("user_type", "investor")
    
    if user_type == "student":
        return [
            {"step": 1, "action": "Read this article on SIP basics", "url": "/wealth/sip-guide", "time": "5 min"},
            {"step": 2, "action": "Try the SIP calculator", "url": "/calculators/sip", "time": "2 min"},
            {"step": 3, "action": "Set up a watchlist", "url": "/markets/watchlist", "time": "3 min"}
        ]
    elif user_type == "business_owner":
        return [
            {"step": 1, "action": "Customize your ET Prime news feed", "url": "/prime/feed", "time": "2 min"},
            {"step": 2, "action": "Review latest economy indicators", "url": "/markets/economy", "time": "5 min"},
            {"step": 3, "action": "Compare corporate loan rates", "url": "/loans", "time": "4 min"}
        ]
    else:
        return [
            {"step": 1, "action": "Set up your ET Markets portfolio tracker", "url": "/markets/portfolio", "time": "2 min"},
            {"step": 2, "action": "Read your personalized market briefing", "url": "/dashboard/briefing", "time": "5 min"},
            {"step": 3, "action": "Check your financial gaps", "url": "/wealth/planning", "time": "3 min"}
        ]
