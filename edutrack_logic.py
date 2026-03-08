import os
import google.generativeai as genai
from typing import List, TypedDict, Optional

# 1. Configuration
# Make sure to set your GEMINI_API_KEY in your environment variables
genai.configure(api_key=os.environ.get("GEMINI_API_KEY"))

# 2. Type Definitions
class Project(TypedDict):
    id: str
    title: str
    description: str
    date: str
    grade: str
    thumbnail: Optional[str]
    tags: Optional[List[str]]

class Student(TypedDict):
    id: str
    name: str
    grade: str
    email: str
    attendance: int
    gpa: float
    performance: str
    projects: List[Project]
    skills: List[str]
    avatar: Optional[str]

# 3. Mock Data
MOCK_STUDENTS: List[Student] = [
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

# 4. AI Logic
def generate_student_summary(student: Student) -> str:
    """Generates a professional academic summary using Gemini."""
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"""
        Generate a professional academic summary and career recommendation for:
        Name: {student['name']}
        Grade: {student['grade']}
        GPA: {student['gpa']}
        Skills: {', '.join(student['skills'])}
        
        Keep it under 200 words and encouraging.
        """
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Error: {str(e)}"

def get_chat_response(student: Student, history: list, message: str) -> str:
    """Handles follow-up questions in a chat format."""
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        # Initialize chat with system instruction
        chat = model.start_chat(history=history)
        
        context = f"You are an advisor for {student['name']}. GPA: {student['gpa']}, Skills: {student['skills']}."
        response = chat.send_message(f"{context}\n\nUser Question: {message}")
        return response.text
    except Exception as e:
        return f"Chat Error: {str(e)}"

# 5. Example Usage
if __name__ == "__main__":
    student = MOCK_STUDENTS[0]
    print(f"--- Summary for {student['name']} ---")
    print(generate_student_summary(student))
