def calculate_sip_needed(target: float, years: int, rate: float) -> float:
    # Standard SIP future value formula
    months = years * 12
    monthly_rate = rate / 12
    if monthly_rate == 0:
        return target / months
    sip = target * monthly_rate / ((1 + monthly_rate) ** months - 1)
    return sip

def prioritize_gaps(gaps: dict) -> list:
    order = []
    if gaps.get('emergency_fund', {}).get('status') == 'gap':
        order.append('emergency_fund')
    if gaps.get('life_insurance', {}).get('status') == 'critical':
        order.append('life_insurance')
    order.append('tax_saving')
    return order

def calculate_total_action(gaps: dict) -> float:
    total = 0
    total += gaps.get('life_insurance', {}).get('gap', 0) / 100 # Approx monthly premium
    if 'investment_goals' in gaps:
        total += sum([g['sip_needed'] for g in gaps['investment_goals']])
    return round(total)

def calculate_financial_gaps(profile: dict) -> dict:
    monthly_income = profile.get('monthly_income', 0)
    monthly_expenses = profile.get('monthly_expenses', 0)
    monthly_surplus = monthly_income - monthly_expenses
    annual_income = monthly_income * 12
    
    gaps = {}
    
    # 1. EMERGENCY FUND GAP
    emergency_needed = monthly_expenses * 6
    emergency_have = profile.get('current_savings', 0)
    gaps['emergency_fund'] = {
        'needed': emergency_needed,
        'have': emergency_have,
        'gap': max(0, emergency_needed - emergency_have),
        'status': 'ok' if emergency_have >= emergency_needed else 'gap',
        'action': 'Keep gap amount in liquid fund or savings account',
        'et_product': 'ET Markets — liquid fund screener'
    }
    
    # 2. INSURANCE GAP (rule: 10-15x annual income)
    insurance_needed = annual_income * 12
    insurance_have = profile.get('insurance_cover', 0)
    gaps['life_insurance'] = {
        'needed': insurance_needed,
        'have': insurance_have,
        'gap': max(0, insurance_needed - insurance_have),
        'status': 'ok' if insurance_have >= insurance_needed else 'critical',
        'action': f'Buy ₹{(insurance_needed - insurance_have):,} additional term cover',
        'et_product': 'ET Insurance Compare'
    }
    
    # 3. INVESTMENT GAP (for each goal)
    goals = profile.get('goals', [])
    investment_gaps = []
    for goal in goals:
        target = goal.get('target_amount', 0)
        years = goal.get('years', 5)
        current_corpus = profile.get('mf_invested', 0) + profile.get('stocks_value', 0)
        sip_needed = calculate_sip_needed(max(0, target - current_corpus), years, rate=0.12)
        investment_gaps.append({
            'goal': goal.get('name'),
            'target': target,
            'years': years,
            'sip_needed': round(sip_needed),
            'current_corpus': current_corpus,
            'action': f'Start ₹{round(sip_needed):,}/month SIP',
            'et_product': 'ET Markets — MF investment tracker'
        })
    gaps['investment_goals'] = investment_gaps
    
    # 4. TAX SAVING GAP
    tax_bracket = profile.get('tax_bracket', 0.20)
    section_80c_used = profile.get('section_80c_used', 0)
    section_80c_limit = 150000
    section_80c_gap = max(0, section_80c_limit - section_80c_used)
    tax_saved_possible = section_80c_gap * tax_bracket
    gaps['tax_saving'] = {
        'section_80c_gap': section_80c_gap,
        'tax_saved_possible': round(tax_saved_possible),
        'recommended_instrument': 'ELSS Mutual Fund',
        'monthly_sip_for_80c': round(section_80c_gap / 12),
        'et_product': 'ET Markets — ELSS fund screener'
    }
    
    # 5. RETIREMENT CORPUS GAP
    current_age = profile.get('age', 30)
    retirement_age = profile.get('retirement_age', 60)
    years_to_retire = max(1, retirement_age - current_age)
    monthly_expense_at_retirement = monthly_expenses * (1.06 ** years_to_retire)  # 6% inflation
    corpus_needed = monthly_expense_at_retirement * 12 * 25  # 4% withdrawal rule
    gaps['retirement'] = {
        'corpus_needed': round(corpus_needed),
        'years_to_retire': years_to_retire,
        'monthly_sip_needed': round(calculate_sip_needed(corpus_needed, years_to_retire, 0.12)),
        'et_product': 'ET Markets — NPS and retirement planner'
    }
    
    return {
        'monthly_surplus': monthly_surplus,
        'gaps': gaps,
        'priority_order': prioritize_gaps(gaps),
        'total_monthly_action_needed': calculate_total_action(gaps)
    }

def calculate_emi(principal: float, annual_rate: float, tenure_years: int) -> dict:
    if tenure_years <= 0 or annual_rate <= 0:
        return {"emi": 0, "total_payment": principal, "total_interest": 0, "principal": principal}
        
    monthly_rate = annual_rate / (12 * 100)
    months = tenure_years * 12
    emi = principal * monthly_rate * (1 + monthly_rate)**months / ((1 + monthly_rate)**months - 1)
    total_payment = emi * months
    return {
        "emi": round(emi),
        "total_payment": round(total_payment),
        "total_interest": round(total_payment - principal),
        "principal": principal
    }
