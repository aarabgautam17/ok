export interface Student {
  id: string;
  name: string;
  grade: string;
  email: string;
  attendance: number;
  gpa: number;
  performance: 'Excellent' | 'Good' | 'Average' | 'Below Average';
  projects: Project[];
  skills: string[];
  avatar?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  grade: string;
  thumbnail?: string;
  tags?: string[];
}

export interface PortfolioData {
  student: Student;
  aiSummary?: string;
}
