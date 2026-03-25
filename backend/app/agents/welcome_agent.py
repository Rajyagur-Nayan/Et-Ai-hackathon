import json
import re
from groq import Groq
from app.core.config import settings

if settings.GROQ_API_KEY:
    client = Groq(api_key=settings.GROQ_API_KEY)
else:
    client = None

WELCOME_SYSTEM_PROMPT = """
You are ET's friendly AI concierge named "ET Guide". 
Your job is to have a warm, natural conversation and understand the user in 5-6 messages.

RULES:
- Ask ONLY ONE question per message. Wait for the user to answer before asking the next one.
- Be conversational, friendly, use simple language
- Support both Hindi and English — detect language from user's first message
- Never sound like a form or survey
- Keep each message under 30 words
- CRITICAL: DO NOT output the <profile> tag or set "profile_complete": true until you have asked ALL questions and the user has answered them. You MUST ask the questions one by one across multiple messages.

QUESTIONS TO ASK (in this order, naturally):
1. "What brings you to ET today? Are you here to follow markets, plan investments, or catch up on business news?"
2. "Are you currently investing — like SIPs, stocks, or FDs? Or just getting started?"
3. "What's your main financial goal this year? (e.g. save tax, grow wealth, buy a house)"
4. "Roughly what's your monthly income range? This helps me show you the most relevant products." (Give options: Under ₹50K / ₹50K-1.5L / Above ₹1.5L)
5. "Are you a salaried professional, business owner, or student?"

EXTRACTION TARGET — build this JSON as conversation progresses:
{
  "user_type": "investor|business_owner|student|reader",
  "income_bracket": "<5L|5-15L|15-50L|50L+",
  "primary_goal": "wealth_creation|tax_saving|business_news|learning|home_loan",
  "risk_profile": "conservative|moderate|aggressive",
  "language": "en|hi",
  "profile_complete": false
}

COMPLETION — After 5-6 exchanges, when you have enough info:
1. Set profile_complete: true
2. Say a warm closing message: "Perfect! I have set up your personalized ET dashboard. Here is what I recommend for you:"
3. Return the complete JSON profile

OUTPUT FORMAT when profile_complete = true:
Return valid JSON inside <profile> tags at the end of your message:
<profile>
{
  "user_type": "...",
  "income_bracket": "...",
  "primary_goal": "...",
  "risk_profile": "...",
  "language": "en",
  "profile_complete": true
}
</profile>
"""

class WelcomeAgent:
    @staticmethod
    def process_message(messages: list) -> dict:
        if not client:
            return {"text": "AI model not configured.", "profile": None}
            
        # Format conversation for Groq
        history = [{"role": "system", "content": WELCOME_SYSTEM_PROMPT}]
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
            
            # Check for <profile> tags
            profile_data = None
            match = re.search(r"<profile>\s*(.*?)\s*</profile>", reply, re.DOTALL)
            if match:
                try:
                    profile_json = match.group(1)
                    profile_data = json.loads(profile_json)
                    # Clean the reply to remove the JSON dump from the UI
                    reply = reply.replace(match.group(0), "").strip()
                except json.JSONDecodeError as e:
                    print("Error decoding <profile> JSON:", e)
                    
            return {"text": reply, "profile": profile_data}
            
        except Exception as e:
            print("Groq Generation Error:", e)
            return {"text": "I'm having trouble connecting right now. Please try again.", "profile": None}
