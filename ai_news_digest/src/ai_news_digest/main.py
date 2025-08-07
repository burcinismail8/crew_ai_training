from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from .crew import run_crew
import json
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Разрешава достъп от React dev server
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/generate-digest")
async def generate_digest(topic: str = Query(..., description="Topic to search news for")):
    """
    Generates a summarized news digest for the given topic.
    """
    try:
        result = run_crew(topic)
        return {"success": True, "news": result}
    except Exception as e:
        return {"success": False, "error": str(e)}