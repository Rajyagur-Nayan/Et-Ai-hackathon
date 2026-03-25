import os
import json
import yfinance as yf
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def get_market_summary():
    try:
        print("DEBUG: Fetching NIFTY data...")
        nifty = yf.Ticker("^NSEI")
        hist = nifty.history(period="5d")
        if hist.empty:
            print("DEBUG: NIFTY data is empty.")
            return "Market data currently unavailable (empty response)."
        current_price = hist['Close'].iloc[-1]
        prev_price = hist['Close'].iloc[-2]
        change = ((current_price - prev_price) / prev_price) * 100
        direction = "Bullish" if change > 0 else "Bearish"
        summary = f"NIFTY 50 is at {current_price:.2f} ({change:+.2f}%). Trend is {direction}."
        print(f"DEBUG: {summary}")
        return summary
    except Exception as e:
        print(f"DEBUG: yfinance Error: {str(e)}")
        return "Market data currently unavailable (network error)."

def generate_financial_advice(data: dict):
    print(f"DEBUG: Generating advice for {data['goal']}...")
    market_summary = get_market_summary()
    print(f"DEBUG: Market Summary: {market_summary}")
    
    prompt = f"""
    User Profile:
    - Age: {data['age']}
    - Income: {data['income']}
    - Expenses: {data['expenses']}
    - Savings: {data['savings']}
    - Goal: {data['goal']}
    - Risk: {data['risk']}

    Calculated Data:
    - SIP Required: {data['sip_value']}
    - Savings Rate: {data['savings_rate']}%
    - Estimated Tax: {data['tax']}

    Market Condition:
    {market_summary}
    
    Generate a structured financial advice JSON.
    Provide actionable steps, specific asset class recommendations based on risk and market trend, and warnings.
    
    Return ONLY JSON in this format. All values MUST be strings (no nested objects):
    {{
        "advice": "Summary of advice",
        "sip_recommendation": "Monthly SIP amount and fund type",
        "risk_analysis": "Analysis of the risk level vs goal",
        "tax_estimation": "Tax saving suggestions",
        "investment_plan": "Specific allocations",
        "warnings": "Red flags or precautions"
    }}
    """
    
    try:
        print("DEBUG: Calling Groq API...")
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a professional financial advisor AI."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        print("DEBUG: Groq API call successful.")
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        print(f"DEBUG: Groq API Error: {str(e)}")
        # Return a fallback JSON if AI fails
        return {
            "advice": "Unable to generate AI advice at this moment due to network connectivity issues.",
            "sip_recommendation": f"Continue your planned SIP of ₹{data['sip_value']}.",
            "risk_analysis": "Standard market risk applies.",
            "tax_estimation": "Consult a tax professional.",
            "investment_plan": "Diversify across index funds and debt as per your risk profile.",
            "warnings": "AI advisory service is temporarily unavailable. Please try again later."
        }
