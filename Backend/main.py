from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import search, compute

app = FastAPI(title="SolarIQ Backend", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search.router)
app.include_router(compute.router)

@app.get("/")
def home():
    return {"message": "SolarIQ Backend Running"}
