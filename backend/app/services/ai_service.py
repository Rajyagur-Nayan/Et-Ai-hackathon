import json
from groq import Groq
from typing import Dict, Any, List
from app.core.config import settings

if settings.GROQ_API_KEY:
    client = Groq(api_key=settings.GROQ_API_KEY)
else:
    client = None

class AIAgentManager:
    """
    Core AI class mapping to different agent personas.
    """
    
    @staticmethod
    def generate_response(prompt: str, context: str = "") -> str:
        if not client:
            return "Mock AI Response: Please set GROQ_API_KEY for real responses. Based on what you asked, here is a helpful simulation."
            
        full_prompt = f"Context:\n{context}\n\nUser Question:\n{prompt}"
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": full_prompt}],
            temperature=0.7,
        )
        return response.choices[0].message.content

    @staticmethod
    def answer_finance_question(question: str, user_profile: Dict[str, Any], stock_data: Dict[str, Any]) -> str:
        context = f"""
        User Profile:
        - Risk Tolerance: {user_profile.get('risk_level', 'Unknown')}
        - Goals: {user_profile.get('goals', [])}
        - Current Market Data Context: {stock_data}
        
        Act as an expert financial advisor. Provide personalized, balanced advice based on the provided stock data and user profile.
        """
        return AIAgentManager.generate_response(question, context)

    @staticmethod
    def summarize_news(news_articles: List[Dict[str, Any]], user_interests: List[str]) -> str:
        context = f"""
        News Articles:
        {news_articles}
        
        User Interests:
        {user_interests}
        
        Act as an executive news summarizer. Output a personalized digest highlighting why these news items matter to someone with the given interests.
        """
        return AIAgentManager.generate_response("Summarize today's latest news for me.", context)
        
    @staticmethod
    def extract_profile_updates(chat_history: str) -> Dict[str, Any]:
        """
        Agent to extract structural profile updates from free-form chat (e.g., detecting if they say 'I make 100k' to update income).
        """
        context = "Extract JSON structure from this chat for keys: income_range, profession, risk_level, interests, goals. Only return valid JSON."
        if not client:
            return {} # Mock fallback
        try:
            res = AIAgentManager.generate_response(chat_history, context)
            # normally we'd parse JSON, for MVP just return empty if mock or failing
            import json
            return json.loads(res.strip("```json\n"))
        except:
            return {}

    @staticmethod
    def fetch_live_catalog_data(service_type: str) -> list:
        """
        Fetches live/realistic partner catalog data using Gemini as the data provider.
        """
        if not client:
            return [] # Mock fallback
            
        schemas = {
            "term_insurance": '''[{"id": "hdfc_click2protect", "provider": "HDFC Life", "plan": "Click2Protect Super", "base_premium_30yr_nonsmoker_1cr": 8400, "claim_settlement_ratio": 98.01, "solvency_ratio": 1.99, "features": ["Critical illness rider", "Accidental death cover"], "best_for": ["age_25_35", "non_smoker"], "url": "https://www.hdfclife.com/term-insurance-plans/click-2-protect-super"}]''',
            "home_loan": '''[{"id": "sbi_home_loan", "provider": "SBI", "plan": "SBI Regular Home Loan", "interest_rate_min": 8.5, "interest_rate_max": 9.65, "processing_fee": 0, "max_tenure_years": 30, "best_for": ["salaried", "government_employee"], "url": "https://sbi.co.in/web/personal-banking/loans/home-loans"}]''',
            "credit_card": '''[{"id": "hdfc_regalia", "provider": "HDFC Bank", "plan": "Regalia Credit Card", "annual_fee": 2500, "rewards": "4 reward points per INR150 spent", "best_for": ["travel", "dining", "income_above_6L"], "url": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/regalia-credit-card"}]'''
        }
        
        schema = schemas.get(service_type, "[]")
        
        context = f"""
        Act as a live financial data API. 
        Provide the latest, realistic Indian market data for: {service_type}.
        Return ONLY a raw JSON array matching this exact schema format:
        {schema}
        Include 3 realistic real-world examples (e.g. from top Indian banks or insurers). Do not include markdown formatting or backticks, just the raw JSON text.
        """
        try:
            res = AIAgentManager.generate_response(f"Fetch live data for {service_type}", context)
            if res.startswith("Mock AI"):
                return []
                
            # Clean up potential markdown formatting from Gemini
            cleaned = res.strip()
            if cleaned.startswith("```json"):
                cleaned = cleaned[7:]
            if cleaned.startswith("```"):
                cleaned = cleaned[3:]
            if cleaned.endswith("```"):
                cleaned = cleaned[:-3]
            
            import json
            return json.loads(cleaned.strip())
        except Exception as e:
            print(f"Error fetching live AI catalog data: {e}")
            return []

