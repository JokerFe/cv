export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  stats: { label: string; value: string }[];
  longDescription?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  views: number;
  comments: number;
  image?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  color: 'primary' | 'accent';
}

export interface Skill {
  name: string;
  icon: string;
  description: string;
  tags: string[];
}