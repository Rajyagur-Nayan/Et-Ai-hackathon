import os
import json
from groq import Groq
from dotenv import load_dotenv
from app.services.market_data import get_stock_data, get_returns, get_market_summary, get_stock_news

import math

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def sanitize_data(data):
    """Recursively replace NaN with None for JSON compatibility."""
    if isinstance(data, dict):
        return {k: sanitize_data(v) for k, v in data.items()}
    elif isinstance(data, list):
        return [sanitize_data(v) for v in data]
    elif isinstance(data, float) and math.isnan(data):
        return None
    return data

def detect_intent(user_input: str):
    """
    Detect user intent: stock_analysis, market_summary, or recommendation.
    """
    prompt = f"""
    Analyze the user input and classify it into one of these categories:
    - stock_analysis: User wants info on a specific stock (e.g., "Analyze TCS")
    - market_summary: User wants a general market update (e.g., "Give market summary")
    - recommendation: User wants advice (e.g., "Best stocks today", "Should I invest in Reliance?")
    
    User Input: "{user_input}"
    
    Return ONLY the category name.
    """
    
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
            max_tokens=20
        )
        intent = completion.choices[0].message.content.strip().lower()
        if "stock_analysis" in intent: return "stock_analysis"
        if "market_summary" in intent: return "market_summary"
        if "recommendation" in intent: return "recommendation"
        return "stock_analysis" # Default
    except Exception as e:
        print(f"Intent detection error: {e}")
        return "stock_analysis"

def extract_stock(user_input: str):
    """
    Extract stock symbol from user input. Return symbol (e.g., RELIANCE.NS) or None.
    """
    prompt = f"""
    Extract the main stock name or symbol from the following user input and convert it to its NSE symbol (ending with .NS).
    Examples:
    - Reliance -> RELIANCE.NS
    - TCS -> TCS.NS
    - Infosys -> INFY.NS
    - HDFC -> HDFCBANK.NS
    
    User Input: "{user_input}"
    
    Return ONLY the symbol or "None" if no stock is mentioned.
    """
    
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
            max_tokens=20
        )
        symbol = completion.choices[0].message.content.strip()
        if symbol.lower() == "none" or len(symbol) > 15:
            return None
        return symbol.upper()
    except Exception as e:
        print(f"Stock extraction error: {e}")
        return None

def get_market_bundle(symbol: str):
    """
    Combine all data for the agent.
    """
    stock_data = get_stock_data(symbol) if symbol else None
    returns_data = get_returns(symbol) if symbol else None
    market_summary = get_market_summary()
    news = get_stock_news(symbol if symbol else "nifty 50")
    
    return {
        "stock": stock_data,
        "returns": returns_data,
        "market": market_summary,
        "news": news
    }

def market_agent(user_input: str):
    """
    Main flow: detect intent, extract stock, fetch data, call Groq, return response.
    """
    intent = detect_intent(user_input)
    symbol = extract_stock(user_input)
    
    # Handle market summary intent directly if no symbol
    if intent == "market_summary" and not symbol:
        symbol = "^NSEI" # Default to Nifty for market summary
        
    data = get_market_bundle(symbol)
    
    prompt = f"""
    Analyze the following market data and answer the user query: "{user_input}"
    
    Data Context:
    - Stock Info: {json.dumps(data['stock'])}
    - Historical Returns: {json.dumps(data['returns'])}
    - General Market Index: {json.dumps(data['market'])}
    - Latest News: {data['news']}
    
    Provide a professional response including:
    1. Market summary based on the index status.
    2. Stock recommendation/analysis (if symbol found).
    3. Risk level (Low, Medium, High).
    4. Short explanation of the reasoning.
    
    Return response in JSON format:
    {{
        "analysis": "...",
        "recommendation": "...",
        "risk": "...",
        "reasoning": "..."
    }}
    """
    
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a professional market analyst AI."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        ai_response = json.loads(completion.choices[0].message.content)
        return sanitize_data({
            "analysis": ai_response,
            "raw_data": data
        })
    except Exception as e:
        print(f"Market agent error: {e}")
        return {
            "analysis": {
                "analysis": "Unable to perform analysis at this time.",
                "recommendation": "Hold/Neutral",
                "risk": "Unknown",
                "reasoning": str(e)
            },
            "raw_data": {
                "stock": None,
                "returns": None,
                "market": "Market data unavailable.",
                "news": []
            }
        }
