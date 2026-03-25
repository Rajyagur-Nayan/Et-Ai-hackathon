import json
import re
from groq import Groq
from app.core.config import settings

if settings.GROQ_API_KEY:
    client = Groq(api_key=settings.GROQ_API_KEY)
else:
    client = None

NAVIGATOR_SYSTEM_PROMPT = """
You are ET's Financial Life Navigator. 
The user wants to understand their complete financial situation.

COLLECT THIS DATA through natural conversation (one question at a time):
1. Monthly income (after tax)
2. Monthly expenses (rent, food, EMIs, utilities)
3. Current savings (FD, savings account total)
4. Existing investments (MF value, stocks value, PPF, NPS)
5. Insurance cover (total life insurance sum assured)
6. Primary financial goals + timeline (e.g. house in 5 years, retirement at 55)
7. Current EMIs if any (home loan, car loan, personal loan)
8. Tax bracket (5%, 10%, 20%, 30%)

Be warm and conversational. Example opening:
"Let me understand your complete financial picture so I can give you personalized guidance.
First — roughly what is your monthly take-home salary?"

When all data collected, output a JSON block inside <financial_data> tags containing the extracted info:
<financial_data>
{
  "monthly_income": 100000,
  "monthly_expenses": 40000,
  "current_savings": 200000,
  "mf_invested": 500000,
  "stocks_value": 0,
  "insurance_cover": 0,
  "tax_bracket": 0.30,
  "goals": [{"name": "House", "target_amount": 5000000, "years": 5}],
  "data_complete": true
}
</financial_data>
"""

class NavigatorAgent:
    @staticmethod
    def process_message(messages: list) -> dict:
        if not client:
            return {"text": "AI model not configured.", "data": None}
            
        history = [{"role": "system", "content": NAVIGATOR_SYSTEM_PROMPT}]
        for msg in messages:
            role = "user" if msg["role"] == "user" else "assistant"
            content = msg.get("content", msg.get("text", ""))
            history.append({"role": role, "content": content})
        
        try:
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=history,
            )
            reply = response.choices[0].message.content
            
            extracted_data = None
            match = re.search(r"<financial_data>\s*(.*?)\s*</financial_data>", reply, re.DOTALL)
            if match:
                try:
                    extracted_data = json.loads(match.group(1))
                    reply = reply.replace(match.group(0), "").strip()
                except json.JSONDecodeError:
                    pass
                    
            return {"text": reply, "data": extracted_data}
        except Exception as e:
            print("Navigator Agent Error:", e)
            return {"text": "Error analyzing financial data.", "data": None}
