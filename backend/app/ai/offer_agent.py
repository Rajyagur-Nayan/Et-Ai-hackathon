import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_offers(user_profile: dict, activity: dict, market_data: dict):
    """
    Generate personalized financial recommendations using Groq LLM (LLM4).
    """
    prompt = f"""
    You are an expert financial cross-sell engine for Economic Times (ET).
    Analyze the following data to generate 3-4 highly personalized financial offers.
    
    USER PROFILE:
    {json.dumps(user_profile, indent=2)}
    
    USER ACTIVITY (Last 24h):
    {json.dumps(activity, indent=2)}
    
    MARKET CONDITIONS:
    {json.dumps(market_data, indent=2)}
    
    LOGIC:
    1. If user is young/student/low-income, offer learning resources or low-cost SIPs.
    2. If user browses stocks and market is bullish, offer advanced trading tools or mid-cap funds.
    3. If user has high income and goal is tax saving, offer ELSS or Insurance.
    4. If user spends time on loan articles, offer loan comparison tools.
    
    Return response in JSON ONLY:
    {{
        "offers": [
            {{
                "title": "Short catchy title",
                "description": "Engaging description (max 15 words)",
                "type": "SIP / Insurance / Loan / Subscription / Learning"
            }}
        ]
    }}
    """
    
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a specialized financial recommendation engine."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        print(f"Offer agent error: {e}")
        return {
            "offers": [
                {
                    "title": "ET Prime Subscription",
                    "description": "Unlock exclusive market insights and personal finance guides.",
                    "type": "Subscription"
                },
                {
                    "title": "Beginner SIP Plan",
                    "description": "Start your investment journey with just ₹500/month.",
                    "type": "SIP"
                }
            ]
        }
