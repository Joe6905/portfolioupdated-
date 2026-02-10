
export enum View {
  TERMINAL = 'TERMINAL',
  PROJECTS = 'PROJECTS',
  SKILLS = 'SKILLS',
  ORACLE = 'ORACLE'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: 'STABLE' | 'DECRYPTED' | 'ENCRYPTED';
  link?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'CORE' | 'FRONTEND' | 'BACKEND' | 'NEURAL';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
