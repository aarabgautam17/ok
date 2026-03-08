import { GoogleGenAI } from "@google/genai";
import { Student } from "../types";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export async function generateStudentSummary(student: Student): Promise<string> {
  if (!apiKey) {
    return "AI Summary is unavailable (API Key missing).";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a professional academic summary and career recommendation for the following student:
      Name: ${student.name}
      Grade: ${student.grade}
      GPA: ${student.gpa}
      Attendance: ${student.attendance}%
      Performance: ${student.performance}
      Skills: ${student.skills.join(", ")}
      Projects: ${student.projects.map(p => p.title).join(", ")}
      
      The summary should be encouraging and highlight strengths. Keep it under 200 words.`,
    });

    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI summary.";
  }
}

export async function getChatResponse(student: Student, history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) {
  if (!apiKey) return "API Key missing.";

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are an expert academic advisor for EduTrack 360. 
        You are discussing the performance and career path of ${student.name}.
        Student Data: Grade ${student.grade}, GPA ${student.gpa}, Skills: ${student.skills.join(", ")}.
        Be professional, encouraging, and data-driven.`,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I encountered an error while processing your request.";
  }
}
