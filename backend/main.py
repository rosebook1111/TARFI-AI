
import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai

# Load secret settings from .env
load_dotenv()

app = FastAPI(title="TARFI AI")

# Allow your local frontend to communicate with Python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "TARFI AI backend is running!"}

@app.post("/api/chat")
def chat(request: ChatRequest):

    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Please enter a message."
        )

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="TARFI AI is not configured yet."
        )

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=message,
        )

        return {
            "reply": response.text
        }

    
    except Exception as e:
        print("GEMINI ERROR:", repr(e))

        raise HTTPException(
            status_code=502,
            detail="TARFI AI couldn't get a response. Please try again."
        )

        