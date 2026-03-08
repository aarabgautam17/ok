import streamlit as st
import pandas as pd
import os
import google.generativeai as genai
from dotenv import load_dotenv
import base64
from PIL import Image
import io

# 1. Setup & Config
load_dotenv()
st.set_page_config(page_title="EduTrack 360", page_icon="🎓", layout="wide")

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

# 2. Mock Data
if 'students' not in st.session_state:
    st.session_state.students = [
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
                },
                { 
                    "id": "p2", 
                    "title": "History Podcast", 
                    "date": "2023-11-20", 
                    "grade": "A-", 
                    "description": "A 5-episode series on the Industrial Revolution impact.",
                    "thumbnail": "https://picsum.photos/seed/podcast/600/400",
                    "tags": ["History", "Media", "Research"]
                }
            ]
        },
        {
            "id": "2",
            "name": "Sarah Miller",
            "grade": "11th Grade",
            "email": "sarah.m@school.edu",
            "attendance": 88,
            "gpa": 3.4,
            "performance": "Good",
            "skills": ["Graphic Design", "Biology", "French"],
            "avatar": "https://picsum.photos/seed/sarah/200/200",
            "projects": [
                { 
                    "id": "p3", 
                    "title": "Cell Model", 
                    "date": "2023-12-10", 
                    "grade": "B+", 
                    "description": "A 3D physical model of a plant cell with interactive parts.",
                    "thumbnail": "https://picsum.photos/seed/cell/600/400",
                    "tags": ["Biology", "Art", "Science"]
                }
            ]
        }
    ]

# 3. Sidebar Navigation
st.sidebar.title("🎓 EduTrack 360")
st.sidebar.markdown("---")
search = st.sidebar.text_input("🔍 Search Students")
filtered_students = [s for s in st.session_state.students if search.lower() in s['name'].lower()]

selected_student_name = st.sidebar.radio("Student List", [s['name'] for s in filtered_students])
selected_student = next(s for s in st.session_state.students if s['name'] == selected_student_name)

# 4. Main Dashboard
col1, col2 = st.columns([2, 1])

with col1:
    # Profile Header
    header_col1, header_col2 = st.columns([1, 4])
    with header_col1:
        st.image(selected_student['avatar'], width=120)
    with header_col2:
        st.title(selected_student['name'])
        st.markdown(f"**{selected_student['grade']}** | {selected_student['email']}")
        st.info(f"Performance: {selected_student['performance']}")

    # Stats
    st.markdown("---")
    s_col1, s_col2, s_col3 = st.columns(3)
    s_col1.metric("GPA", selected_student['gpa'])
    s_col2.metric("Attendance", f"{selected_student['attendance']}%")
    s_col3.metric("Projects", len(selected_student['projects']))

    # Skills
    st.subheader("Skills & Competencies")
    st.markdown(" ".join([f"`{skill}`" for skill in selected_student['skills']]))

    # Projects
    st.subheader("Key Projects")
    for project in selected_student['projects']:
        with st.container():
            p_col1, p_col2 = st.columns([1, 2])
            with p_col1:
                st.image(project['thumbnail'], use_container_width=True)
            with p_col2:
                st.bold(project['title'])
                st.caption(f"Grade: {project['grade']} | {project['date']}")
                st.write(project['description'])
                st.markdown(" ".join([f"#{tag}" for tag in project['tags']]))
            st.markdown("---")

with col2:
    st.subheader("AI Portfolio Assistant")
    
    # Summary Generation
    if st.button("✨ Generate AI Insight", use_container_width=True):
        if not api_key:
            st.error("API Key missing!")
        else:
            with st.spinner("Analyzing performance..."):
                model = genai.GenerativeModel('gemini-1.5-flash')
                prompt = f"Summarize academic performance for {selected_student['name']}. GPA: {selected_student['gpa']}, Skills: {selected_student['skills']}."
                response = model.generate_content(prompt)
                st.success("AI Summary Generated")
                st.markdown(response.text)

    st.markdown("---")
    
    # Chat Interface
    st.subheader("Advisor Chat")
    if "messages" not in st.session_state:
        st.session_state.messages = []

    # Display chat history
    for message in st.session_state.messages:
        with st.chat_message(message["role"]):
            st.markdown(message["content"])

    if prompt := st.chat_input(f"Ask about {selected_student['name']}..."):
        st.session_state.messages.append({"role": "user", "content": prompt})
        with st.chat_message("user"):
            st.markdown(prompt)

        with st.chat_message("assistant"):
            if not api_key:
                response_text = "API Key missing. Please set GEMINI_API_KEY."
            else:
                model = genai.GenerativeModel('gemini-1.5-flash')
                chat = model.start_chat(history=[])
                full_prompt = f"Context: Student is {selected_student['name']}, GPA {selected_student['gpa']}. Question: {prompt}"
                response = chat.send_message(full_prompt)
                response_text = response.text
            
            st.markdown(response_text)
            st.session_state.messages.append({"role": "assistant", "content": response_text})

# 5. Export Features
st.sidebar.markdown("---")
st.sidebar.subheader("Export Data")

# CSV Export
df = pd.DataFrame([selected_student])
csv = df.to_csv(index=False).encode('utf-8')
st.sidebar.download_button(
    "📥 Download CSV",
    csv,
    f"{selected_student['name']}_data.csv",
    "text/csv",
    use_container_width=True
)

# Profile Pic Upload
st.sidebar.subheader("Update Profile")
uploaded_file = st.sidebar.file_input("Upload Avatar", type=['png', 'jpg', 'jpeg'])
if uploaded_file:
    # In a real app, you'd save this to a database or storage
    st.sidebar.success("Avatar uploaded!")
