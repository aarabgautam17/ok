from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

app = FastAPI(title="EduTrack 360 API")

# Enable CORS so your React frontend can talk to this Python backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class Project(BaseModel):
    id: str
    title: str
    description: str
    date: str
    grade: str
    thumbnail: Optional[str] = None
    tags: Optional[List[str]] = None

class Student(BaseModel):
    id: str
    name: str
    grade: str
    email: str
    attendance: int
    gpa: float
    performance: str
    projects: List[Project]
    skills: List[str]
    avatar: Optional[str] = None

class ChatRequest(BaseModel):
    student_id: str
    message: str
    history: List[dict] # Format: [{"role": "user", "parts": ["..."]}, ...]

# --- Mock Database ---
MOCK_STUDENTS = [
    {
        "id": "1",
        "name": "Alex Johnson",
        "grade": "10th Grade",
        "email": "alex.j@school.edu",
        "attendance": 95,
        "gpa": 3.8,
        "performance": "Excellent",
        "skills": ["Python", "Mathematics", "Public Speaking"],
        "avatar": "https://picsum.photos/seed/alex/200/200",
        "projects": [
            { 
                "id": "p1", 
                "title": "Smart Garden", 
                "date": "2024-01-15", 
                "grade": "A", 
                "description": "An automated irrigation system using IoT sensors and Python.",
                "thumbnail": "https://picsum.photos/seed/garden/600/400",
                "tags": ["IoT", "Python", "Hardware"]
            }
        ]
    }
]

# --- Endpoints ---

@app.get("/")
async def root():
    return {"message": "EduTrack 360 Python API is running!"}

@app.get("/students", response_model=List[Student])
async def get_students():
    return MOCK_STUDENTS

@app.get("/students/{student_id}/summary")
async def get_summary(student_id: str):
    student = next((s for s in MOCK_STUDENTS if s["id"] == student_id), None)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"Summarize academic performance for {student['name']}. GPA: {student['gpa']}, Skills: {student['skills']}."
        response = model.generate_content(prompt)
        return {"summary": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat")
async def chat_with_advisor(request: ChatRequest):
    student = next((s for s in MOCK_STUDENTS if s["id"] == request.student_id), None)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        chat = model.start_chat(history=request.history)
        response = chat.send_message(f"Context: Student is {student['name']}. Question: {request.message}")
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
