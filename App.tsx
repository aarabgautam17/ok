import { useState, useEffect, ReactNode, useRef } from "react";
import { 
  Users, 
  GraduationCap, 
  TrendingUp, 
  Calendar, 
  Search, 
  FileText, 
  Sparkles,
  ChevronRight,
  Plus,
  LayoutDashboard,
  Settings,
  LogOut,
  Mail,
  Award,
  BookOpen,
  Camera,
  ExternalLink,
  Clock,
  Tag
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Student, Project } from "./types";
import { generateStudentSummary } from "./services/gemini";
import PortfolioExport from "./components/PortfolioExport";
import { exportToCSV } from "./services/exportUtils";
import ReactMarkdown from "react-markdown";
import AIChat from "./components/AIChat";

const MOCK_STUDENTS: Student[] = [
  {
    id: "1",
    name: "Alex Johnson",
    grade: "10th Grade",
    email: "alex.j@school.edu",
    attendance: 95,
    gpa: 3.8,
    performance: "Excellent",
    skills: ["Python", "Mathematics", "Public Speaking"],
    avatar: "https://picsum.photos/seed/alex/200/200",
    projects: [
      { 
        id: "p1", 
        title: "Smart Garden", 
        date: "2024-01-15", 
        grade: "A", 
        description: "An automated irrigation system using IoT sensors and Python.",
        thumbnail: "https://picsum.photos/seed/garden/600/400",
        tags: ["IoT", "Python", "Hardware"]
      },
      { 
        id: "p2", 
        title: "History Podcast", 
        date: "2023-11-20", 
        grade: "A-", 
        description: "A 5-episode series on the Industrial Revolution impact.",
        thumbnail: "https://picsum.photos/seed/podcast/600/400",
        tags: ["History", "Media", "Research"]
      }
    ]
  },
  {
    id: "2",
    name: "Sarah Miller",
    grade: "11th Grade",
    email: "sarah.m@school.edu",
    attendance: 88,
    gpa: 3.4,
    performance: "Good",
    skills: ["Graphic Design", "Biology", "French"],
    avatar: "https://picsum.photos/seed/sarah/200/200",
    projects: [
      { 
        id: "p3", 
        title: "Cell Model", 
        date: "2023-12-10", 
        grade: "B+", 
        description: "A 3D physical model of a plant cell with interactive parts.",
        thumbnail: "https://picsum.photos/seed/cell/600/400",
        tags: ["Biology", "Art", "Science"]
      }
    ]
  },
  {
    id: "3",
    name: "David Chen",
    grade: "9th Grade",
    email: "david.c@school.edu",
    attendance: 92,
    gpa: 3.9,
    performance: "Excellent",
    skills: ["Chess", "Algorithms", "Physics"],
    avatar: "https://picsum.photos/seed/david/200/200",
    projects: [
      { 
        id: "p4", 
        title: "Chess Engine", 
        date: "2024-02-05", 
        grade: "A", 
        description: "A simple chess AI built with JavaScript implementing minimax.",
        thumbnail: "https://picsum.photos/seed/chess/600/400",
        tags: ["Coding", "AI", "Logic"]
      }
    ]
  }
];

export default function App() {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState<Student>(MOCK_STUDENTS[0]);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const summary = await generateStudentSummary(selectedStudent);
    setAiSummary(summary);
    setIsGenerating(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const updatedStudents = students.map(s => 
          s.id === selectedStudent.id ? { ...s, avatar: base64String } : s
        );
        setStudents(updatedStudents);
        setSelectedStudent({ ...selectedStudent, avatar: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    setAiSummary(""); // Reset summary when student changes
  }, [selectedStudent.id]);

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <GraduationCap className="text-white" size={24} />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800">EduTrack 360</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Main Menu</div>
          <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <SidebarItem icon={<Users size={18} />} label="Students" />
          <SidebarItem icon={<Calendar size={18} />} label="Attendance" />
          <SidebarItem icon={<TrendingUp size={18} />} label="Performance" />
          
          <div className="pt-6 text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Student List</div>
          <div className="relative mb-4 px-3">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {filteredStudents.map(student => (
            <button
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                selectedStudent.id === student.id 
                  ? "bg-indigo-50 text-indigo-700 font-medium" 
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${
                student.performance === 'Excellent' ? 'bg-emerald-500' : 
                student.performance === 'Good' ? 'bg-blue-500' : 'bg-amber-500'
              }`} />
              {student.name}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-1">
          <SidebarItem icon={<Settings size={18} />} label="Settings" />
          <SidebarItem icon={<LogOut size={18} />} label="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-1">Student Portfolio</h2>
            <p className="text-slate-500">Comprehensive academic and extracurricular record</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => exportToCSV(selectedStudent)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium"
            >
              <FileText size={16} />
              Export CSV
            </button>
            <PortfolioExport 
              student={selectedStudent} 
              aiSummary={aiSummary} 
              elementId="portfolio-content" 
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Student Info & Projects */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              id="portfolio-content"
              key={selectedStudent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Profile Header */}
              <div className="p-8 bg-gradient-to-br from-indigo-600 to-violet-700 text-white relative">
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl font-bold border-4 border-white/30 shadow-xl overflow-hidden">
                      {selectedStudent.avatar ? (
                        <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        selectedStudent.name.charAt(0)
                      )}
                    </div>
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"
                    >
                      <Camera size={24} className="text-white" />
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleAvatarUpload} 
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-1">{selectedStudent.name}</h3>
                    <div className="flex items-center gap-4 text-indigo-100 text-sm">
                      <span className="flex items-center gap-1"><GraduationCap size={14} /> {selectedStudent.grade}</span>
                      <span className="flex items-center gap-1"><Mail size={14} /> {selectedStudent.email}</span>
                      <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                        {selectedStudent.performance}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 border-b border-slate-100">
                <StatCard label="GPA" value={selectedStudent.gpa.toFixed(2)} icon={<Award className="text-amber-500" />} />
                <StatCard label="Attendance" value={`${selectedStudent.attendance}%`} icon={<Calendar className="text-indigo-500" />} />
                <StatCard label="Projects" value={selectedStudent.projects.length.toString()} icon={<BookOpen className="text-emerald-500" />} />
              </div>

              {/* Content Sections */}
              <div className="p-8 space-y-8">
                <section>
                  <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <TrendingUp size={20} className="text-indigo-600" />
                    Skills & Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <BookOpen size={20} className="text-indigo-600" />
                      Key Projects
                    </h4>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Portfolio Showcase</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedStudent.projects.map(project => (
                      <div key={project.id} className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                        <div className="h-40 overflow-hidden relative">
                          <img 
                            src={project.thumbnail || `https://picsum.photos/seed/${project.id}/600/400`} 
                            alt={project.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 right-3">
                            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-[10px] font-bold text-indigo-600 shadow-sm">
                              GRADE {project.grade}
                            </span>
                          </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 mb-2">
                            <h5 className="font-bold text-slate-800 flex-1">{project.title}</h5>
                            <ExternalLink size={14} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                          </div>
                          <p className="text-sm text-slate-500 mb-4 line-clamp-2">{project.description}</p>
                          <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                              <Clock size={10} />
                              {project.date}
                            </div>
                            <div className="flex gap-1">
                              {project.tags?.slice(0, 2).map(tag => (
                                <span key={tag} className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[9px] font-bold uppercase">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {aiSummary && (
                  <section className="p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                    <h4 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                      <Sparkles size={20} className="text-indigo-600" />
                      AI Academic Insight
                    </h4>
                    <div className="prose prose-sm text-indigo-800 leading-relaxed">
                      <ReactMarkdown>{aiSummary}</ReactMarkdown>
                    </div>
                  </section>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: AI & Actions */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <Sparkles className="text-indigo-600" size={20} />
                </div>
                <h4 className="font-bold text-slate-800">AI Portfolio Assistant</h4>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Generate a comprehensive academic summary and personalized career recommendations based on this student's performance data.
              </p>
              <button 
                onClick={handleGenerateSummary}
                disabled={isGenerating}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing Data...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate AI Insight
                  </>
                )}
              </button>
            </div>

            {/* AI Chat Integration */}
            <AIChat student={selectedStudent} />

            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative">
              <div className="relative z-10">
                <h4 className="font-bold mb-2">School Admin Tip</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Use the export feature to generate official transcripts and student portfolios for college applications.
                </p>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <GraduationCap size={120} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
      active ? "bg-indigo-600 text-white font-medium shadow-md shadow-indigo-200" : "text-slate-600 hover:bg-slate-50"
    }`}>
      {icon}
      {label}
    </button>
  );
}

function StatCard({ label, value, icon }: { label: string, value: string, icon: ReactNode }) {
  return (
    <div className="p-6 flex flex-col items-center text-center border-r border-slate-100 last:border-0">
      <div className="mb-2">{icon}</div>
      <div className="text-2xl font-bold text-slate-800">{value}</div>
      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</div>
    </div>
  );
}
