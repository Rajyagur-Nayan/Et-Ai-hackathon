from groq import Groq
from app.core.config import settings

if settings.GROQ_API_KEY:
    client = Groq(api_key=settings.GROQ_API_KEY)
else:
    client = None

MARKETPLACE_SYSTEM_PROMPT = """
You are ET's Services Concierge. The user wants to find the best financial service.

When user mentions a service need, collect qualification data through conversation.

SERVICE QUALIFICATION QUESTIONS:

For home_loan:
- Property value they want to buy?
- Down payment available?
- Monthly income?
- Existing EMIs per month?
- Employment type (salaried/self-employed)?

For term_insurance:
- Age?
- Smoker? (yes/no)
- Annual income?
- Existing life cover?
- Number of dependents?

For credit_card:
- Monthly spending amount?
- Primary spending category (travel/fuel/shopping/dining)?
- Annual income?
- Do you already have credit cards?

Ask one question at a time. Be conversational.
Once you have all data, output a JSON block like:
<qualification>
{
  "service_type": "home_loan",
  "data": { "property_value": 5000000, "employment_type": "salaried", "down_payment": 500000, "monthly_income": 60000, "existing_emis": 0 },
  "qualification_complete": true
}
</qualification>
"""

class MarketplaceAgent:
    @staticmethod
    def process_message(messages: list) -> dict:
        if not client:
            return {"text": "AI model not configured.", "qualification": None}
            
        history = [{"role": "system", "content": MARKETPLACE_SYSTEM_PROMPT}]
        for msg in messages:
            role = "user" if msg["role"] == "user" else "assistant"
            content = msg.get("content", msg.get("text", ""))
            history.append({"role": role, "content": content})
        
        import re
        import json
        
        try:
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=history,
            )
            reply = response.choices[0].message.content
            
            qualification = None
            match = re.search(r"<qualification>\s*(.*?)\s*</qualification>", reply, re.DOTALL)
            if match:
                try:
                    qualification = json.loads(match.group(1))
                    reply = reply.replace(match.group(0), "").strip()
                except:
                    pass
                    
            return {"text": reply, "qualification": qualification}
        except:
            return {"text": "Error continuing qualification.", "qualification": None}
