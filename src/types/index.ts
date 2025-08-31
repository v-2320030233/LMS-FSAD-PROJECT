export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  lastModified: string;
}

export interface Assignment {
  id: number;
  title: string;
  course: string;
  dueDate: string;
  status: 'pending' | 'completed';
  description: string;
  submissions: Submission[];
}

export interface Submission {
  id: number;
  fileName: string;
  file: File | null;
  submittedAt: string;
  notes: string;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  progress: number;
  students: number;
  image: string;
  materials: CourseMaterial[];
}

export interface CourseMaterial {
  id: number;
  type: 'presentation' | 'assignment';
  title: string;
  description: string;
  fileUrl?: string;
  dueDate?: string;
}

export interface Notification {
  id: number;
  type: 'assignment' | 'reminder' | 'message';
  title: string;
  message: string;
  time: string;
  icon: any;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
}