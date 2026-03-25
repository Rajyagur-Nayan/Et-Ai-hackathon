from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.financial_calculator import calculate_sip, calculate_savings_rate, estimate_tax, goal_projection
from app.ai.financial_agent import generate_financial_advice

router = APIRouter()

class FinancialInput(BaseModel):
    age: int
    income: float
    expenses: float
    savings: float
    goal: str
    risk: str
    duration_years: int

@router.post("/analyze")
async def analyze_finances(data: FinancialInput):
    try:
        # 1. Run Calculations
        savings_rate = calculate_savings_rate(data.income, data.expenses)
        tax = estimate_tax(data.income * 12) # Annual income
        
        # Assume SIP is for a target goal of 2x their current annual income over the duration
        target_amount = data.income * 12 * 2 
        sip_value = calculate_sip(target_amount, data.duration_years)
        
        # 2. Call Groq AI
        ai_input = data.dict()
        ai_input.update({
            "sip_value": sip_value,
            "savings_rate": savings_rate,
            "tax": tax
        })
        
        advice = generate_financial_advice(ai_input)
        
        # 3. Return combined result
        return {
            "calculations": {
                "savings_rate": savings_rate,
                "annual_tax_estimate": tax,
                "monthly_sip_target": sip_value,
                "projected_goal_value": target_amount
            },
            "ai_advice": advice
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
