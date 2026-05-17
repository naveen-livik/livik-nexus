from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Likvik Nexus Backend",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Likvik Nexus Backend Running"
    }

@app.post("/analyze")
async def analyze_project(data: dict):
    requirement = data.get("requirement")

    return {
        "status": "success",
        "requirement": requirement,
        "analysis": "Requirement received successfully"
    }