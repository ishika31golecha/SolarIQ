from fastapi import APIRouter
from models.search_model import SearchInput
from supabase_client import supabase

router = APIRouter(prefix="/search", tags=["Search"])


@router.post("/")
def search_location(data: SearchInput):

    location = data.location.strip().lower()
    print("SEARCH INPUT:", location)

    # Debug print list of place names
    debug = supabase.table("places").select("id, place_name").execute()
    print("DEBUG: Full place_name list:")
    print(debug.data)

    # Query Supabase
    result = (
        supabase.table("places")
        .select("*")
        .ilike("place_name", f"%{location}%")
        .execute()
    )

    print("SUPABASE RESPONSE:", result.data)

    # If no place found
    if not result.data:
        return {
            "success": False,
            "message": "No rooftop found for this location."
        }

    # Pick first match
    row = result.data[0]

    # Return clean structure expected by frontend
    return {
        "success": True,
        "place_name": row["place_name"],
        "image_url": row["image_url"],     # 🔥 MUST MATCH FRONTEND EXACTLY
        "rooftop_area": 200,               # placeholder - optional
        "num_panels": 20,                  # placeholder
        "estimated_cost": 100000,          # placeholder
        "monthly_savings": 2500,           # placeholder
        "annual_savings": 30000            # placeholder
    }
