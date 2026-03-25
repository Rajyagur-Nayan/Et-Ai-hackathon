import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

class AIClient:
    def __init__(self):
        self.client = Groq(api_key=os.getenv("GROQ_API_KEY"))
        self.model = "llama-3.3-70b-versatile"

    def generate_response(self, prompt: str, json_mode: bool = False):
        try:
            params = {
                "model": self.model,
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.5
            }
            if json_mode:
                params["response_format"] = {"type": "json_object"}
            
            completion = self.client.chat.completions.create(**params)
            return completion.choices[0].message.content
        except Exception as e:
            print(f"Groq API Error: {e}")
            return None

ai_client = AIClient()
