from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from app.services.financial_calc import calculate_sip_needed, calculate_emi

router = APIRouter()

class SIPRequest(BaseModel):
    target_amount: float
    years: int
    current_investment: float = 0
    expected_rate: float = 0.12

@router.post("/sip-calculator")
def sip_calculator(req: SIPRequest):
    monthly_sip = calculate_sip_needed(max(0, req.target_amount - req.current_investment), req.years, req.expected_rate)
    
    # Generate year-by-year projection for Recharts
    projection = []
    current = req.current_investment
    yearly_investment = monthly_sip * 12
    for year in range(1, req.years + 1):
        current = (current + yearly_investment) * (1 + req.expected_rate)
        projection.append({"year": year, "corpus": round(current), "invested": round(req.current_investment + yearly_investment * year)})
        
    return {
        "monthly_sip_needed": round(monthly_sip),
        "total_invested": round(req.current_investment + (monthly_sip * 12 * req.years)),
        "total_returns": round(projection[-1]["corpus"] if projection else 0),
        "growth_chart_data": projection,
        "recommended_categories": [
            {"name": "Large Cap / Index funds", "reason": "Stable growth foundation"},
            {"name": "Flexi Cap funds", "reason": "Dynamic market cap allocation"},
            {"name": "Mid Cap funds", "reason": "Higher growth potential for long term"}
        ]
    }

class TaxRequest(BaseModel):
    annual_income: float
    section_80c_invested: float = 0
    health_insurance_premium: float = 0
    nps_contribution: float = 0
    home_loan_interest: float = 0
    hra_claimed: float = 0

@router.post("/tax-calculator")
def tax_calculator(req: TaxRequest):
    # Old Regime Calculation (Simplified)
    total_deductions = min(150000, req.section_80c_invested) + \
                       min(25000, req.health_insurance_premium) + \
                       min(50000, req.nps_contribution) + \
                       min(200000, req.home_loan_interest) + \
                       req.hra_claimed
                       
    taxable_old = max(0, req.annual_income - total_deductions - 50000) # 50K standard deduction
    
    def calc_tax(income, slabs):
        tax = 0
        for limit, rate in slabs:
            if income > limit[0]:
                taxable = min(income, limit[1]) - limit[0]
                tax += taxable * rate
        return tax

    old_slabs = [
        ((250000, 500000), 0.05),
        ((500000, 1000000), 0.20),
        ((1000000, float('inf')), 0.30)
    ]
    old_tax = calc_tax(taxable_old, old_slabs)
    if taxable_old <= 500000: old_tax = 0

    # New Regime Calculation
    taxable_new = max(0, req.annual_income - 50000)
    new_slabs = [
        ((300000, 600000), 0.05),
        ((600000, 900000), 0.10),
        ((900000, 1200000), 0.15),
        ((1200000, 1500000), 0.20),
        ((1500000, float('inf')), 0.30)
    ]
    new_tax = calc_tax(taxable_new, new_slabs)
    if taxable_new <= 700000: new_tax = 0

    return {
        "old_regime_tax": round(old_tax),
        "new_regime_tax": round(new_tax),
        "recommended_regime": "old" if old_tax < new_tax else "new",
        "savings_via_80c_gap": min(150000 - min(150000, req.section_80c_invested), 150000) * 0.30,
        "breakdown": {
            "80C": min(150000, req.section_80c_invested),
            "80D": min(25000, req.health_insurance_premium),
            "80CCD": min(50000, req.nps_contribution)
        }
    }
