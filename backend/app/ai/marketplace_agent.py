from app.ai.ai_client import ai_client
from app.services.marketplace_data import get_marketplace_data
import json

class MarketplaceAgent:
    def __init__(self):
        self.system_prompt = "You are a specialized Financial Advisor Agent in the ET-Gen AI Futures marketplace."

    def analyze_marketplace(self, user_profile: dict):
        scraped_data = get_marketplace_data()
        
        prompt = f"""
{self.system_prompt}

### USER PROFILE:
{json.dumps(user_profile, indent=2)}

### LIVE MARKETPLACE DATA (Scraped):
{json.dumps(scraped_data, indent=2)}

### TASK:
1. Recommend the BEST loan OR insurance option from the available data.
2. Explain WHY it fits this specific user based on their goal, income, and risk.
3. Mention the specific interest rate or premium.
4. Keep the answer professional, simple, and personalized.

### RESPONSE FORMAT (JSON):
{{
    "recommendation": "Short headline recommendation",
    "analysis": "Detailed personalized explanation",
    "details": {{
        "provider": "SBI / HDFC / LIC",
        "value": "Rate or Premium amount",
        "type": "Loan or Insurance type"
    }},
    "alternative": "A secondary best option or a helpful tip"
}}
"""
        response = ai_client.generate_response(prompt, json_mode=True)
        if response:
            try:
                return json.loads(response)
            except:
                return {"error": "Failed to parse AI response"}
        return {"error": "AI Agent unavailable"}

marketplace_agent = MarketplaceAgent()
