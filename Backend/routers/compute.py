from fastapi import APIRouter
from models.compute_model import estimate_rooftop_area, compute_solar_metrics

router = APIRouter(prefix="/compute", tags=["Compute"])


@router.post("/")
def compute_metrics(data: dict):
    image_url = data.get("image_url")
    
    area = estimate_rooftop_area(image_url)
    metrics = compute_solar_metrics(area)

    return {
        "success": True,
        "area": metrics["area"],
        "num_panels": metrics["num_panels"],
        "capacity_kw": metrics["capacity_kw"],
        "estimated_cost": metrics["estimated_cost"],
        "monthly_savings": metrics["monthly_savings"],
        "annual_savings": metrics["annual_savings"],
        "installation_time": metrics["installation_time"]
    }
