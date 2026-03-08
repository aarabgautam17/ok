# EduTrack 360

EduTrack 360 is a comprehensive school management and student portfolio tracking system with AI-powered insights. It allows educators to manage student records, track academic performance, and generate AI-driven career recommendations.

## Features

- **Student Portfolio Management**: Track GPA, attendance, skills, and projects.
- **AI Academic Insight**: Generate professional summaries and career advice using Google Gemini AI.
- **Interactive AI Chat**: Ask follow-up questions about student performance in a real-time chat interface.
- **Project Showcase**: Rich visual display of student projects with thumbnails and tags.
- **Multi-Format Export**:
  - **PDF Export**: Download a professional portfolio document.
  - **CSV Export**: Export student data for administrative use.
- **Profile Customization**: Upload and manage student profile pictures.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/edutrack.git
   cd edutrack
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to `http://localhost:3000` in your browser.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **AI**: Google Gemini API (@google/genai)
- **Export**: jsPDF, html2canvas

## License

This project is licensed under the Apache-2.0 License.
