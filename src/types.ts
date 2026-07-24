export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  process: string[];
  turnaroundTime: string;
  requiredDocuments: string[];
  icon: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
}
