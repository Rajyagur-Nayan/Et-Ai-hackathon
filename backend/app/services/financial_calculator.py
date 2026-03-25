import math

def calculate_sip(target_amount: float, years: int, expected_rate: float = 0.12):
    """
    SIP formula: FV = P * ((1 + r)^n - 1) / r
    Rearranged for P: P = FV * r / ((1 + r)^n - 1)
    """
    if math.isnan(target_amount) or math.isnan(years) or years <= 0:
        return 0
        
    if expected_rate <= 0:
        return round(target_amount / (years * 12), 2)
    
    r = expected_rate / 12
    n = years * 12
    try:
        p = target_amount * r / ((1 + r)**n - 1)
        return round(p, 2)
    except (ZeroDivisionError, OverflowError):
        return 0

def calculate_savings_rate(income: float, expenses: float):
    if math.isnan(income) or math.isnan(expenses) or income <= 0:
        return 0
    savings = income - expenses
    return round((savings / income) * 100, 2)

def estimate_tax(income: float):
    """
    Simplified Indian Income Tax estimation (New Regime FY 24-25)
    """
    if math.isnan(income) or income <= 0:
        return 0
        
    taxable_income = max(0, income - 75000)
    tax = 0
    # ... (rest of the logic is same, just making it safe)
    slabs = [
        (300000, 600000, 0.05),
        (600000, 900000, 0.10),
        (900000, 1200000, 0.15),
        (1200000, 1500000, 0.20),
        (1500000, float('inf'), 0.30)
    ]
    
    for start, end, rate in slabs:
        if taxable_income > start:
            taxable_in_slab = min(taxable_income, end) - start
            tax += taxable_in_slab * rate
            
    if taxable_income <= 700000:
        tax = 0
        
    return round(tax, 2)

def goal_projection(current_savings: float, monthly_sip: float, rate: float, years: int):
    """
    FV = [PV * (1 + r)^n] + [P * ((1 + r)^n - 1) / r]
    """
    if any(math.isnan(x) for x in [current_savings, monthly_sip, rate, years]):
        return 0
        
    r = rate / 12
    n = years * 12
    
    try:
        future_value_savings = current_savings * (1 + r)**n
        future_value_sip = monthly_sip * ((1 + r)**n - 1) / r if r > 0 else monthly_sip * n
        return round(future_value_savings + future_value_sip, 2)
    except (ZeroDivisionError, OverflowError):
        return round(current_savings + (monthly_sip * n), 2)
