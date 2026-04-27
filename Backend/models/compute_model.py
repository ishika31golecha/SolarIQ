# models/compute_model.py

# ---------------------------------------------------------------
# 1. Estimate rooftop area (simple constant-area model)
# ---------------------------------------------------------------

def estimate_rooftop_area(image_url: str) -> float:
    """
    Placeholder formula for rooftop area estimation.
    In future, replace with segmentation model.
    """
    return 120.0  # fixed area for now


# ---------------------------------------------------------------
# 2. Compute solar panel + cost metrics
# ---------------------------------------------------------------

def compute_solar_metrics(area: float) -> dict:
    """
    Given rooftop area → compute panel count, capacity, cost, savings.
    """

    PANEL_AREA = 2.0            # m² per panel
    PANEL_CAPACITY = 0.5        # 500W per panel
    COST_PER_KW = 45000         # ₹ per kW
    MONTHLY_UNIT_SAVINGS = 120  # ₹ saved per panel per month

    num_panels = max(1, int(area // PANEL_AREA))
    capacity_kw = num_panels * PANEL_CAPACITY
    estimated_cost = capacity_kw * COST_PER_KW

    monthly_savings = num_panels * MONTHLY_UNIT_SAVINGS
    annual_savings = monthly_savings * 12

    return {
        "area": area,
        "num_panels": num_panels,
        "capacity_kw": round(capacity_kw, 2),
        "estimated_cost": estimated_cost,
        "monthly_savings": monthly_savings,
        "annual_savings": annual_savings,
        "installation_time": "7-10 days"
    }
